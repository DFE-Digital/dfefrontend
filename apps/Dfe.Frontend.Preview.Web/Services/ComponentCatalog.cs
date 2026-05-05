using System.Net;
using System.Text.RegularExpressions;
using Dfe.Frontend.Preview.Web.Models;
using Markdig;
using Markdig.Extensions.AutoIdentifiers;
using YamlDotNet.Serialization;
using YamlDotNet.Serialization.NamingConventions;

namespace Dfe.Frontend.Preview.Web.Services;

public sealed class ComponentCatalog(IWebHostEnvironment env) : IComponentCatalog
{
  private static readonly Regex FrontMatterRegex =
    new(@"^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n([\s\S]*)$", RegexOptions.Multiline, TimeSpan.FromSeconds(2));

  private static readonly MarkdownPipeline MdPipeline =
    new MarkdownPipelineBuilder()
      .UseAdvancedExtensions()
      .UseAutoIdentifiers(AutoIdentifierOptions.GitHub)
      .Build();

  private static readonly Regex BodyHeadingRx = new(
    @"<h([23])[^>]*\bid=""([^""]+)""[^>]*>(.*?)</h\1>",
    RegexOptions.Singleline | RegexOptions.IgnoreCase | RegexOptions.Compiled,
    TimeSpan.FromSeconds(2));

  private static readonly IDeserializer YamlDeserializer = new DeserializerBuilder()
    .WithNamingConvention(CamelCaseNamingConvention.Instance)
    .IgnoreUnmatchedProperties()
    .Build();

  private IReadOnlyList<ComponentSummary>? _summaries;
  private readonly Dictionary<string, ComponentPageModel> _pages = new(StringComparer.OrdinalIgnoreCase);

  public IReadOnlyList<ComponentSummary> ListSummaries()
  {
    EnsureLoaded();
    return _summaries!;
  }

  public ComponentPageModel? Get(string slug)
  {
    EnsureLoaded();
    return _pages.GetValueOrDefault(slug);
  }

  private void EnsureLoaded()
  {
    if (_summaries is not null)
      return;

    var dir = Path.Combine(env.ContentRootPath, "Content", "components");
    if (!Directory.Exists(dir))
    {
      _summaries = [];
      return;
    }

    var list = new List<ComponentSummary>();
    foreach (var path in Directory.GetFiles(dir, "*.md"))
    {
      var parsed = ParseFile(path);
      if (parsed is null)
        continue;

      list.Add(
        new ComponentSummary(
          parsed.Slug,
          parsed.Title,
          parsed.Status,
          parsed.Javascript,
          StripMarkdown(parsed.Summary)));

      _pages[parsed.Slug] = parsed;
    }

    _summaries = list.OrderBy(s => s.Title, StringComparer.OrdinalIgnoreCase).ToList();
  }

  private ComponentPageModel? ParseFile(string path)
  {
    var raw = File.ReadAllText(path);
    var match = FrontMatterRegex.Match(raw);
    if (!match.Success)
      return null;

    ComponentFrontMatter? fm;
    try
    {
      fm = YamlDeserializer.Deserialize<ComponentFrontMatter>(match.Groups[1].Value.Trim());
    }
    catch
    {
      return null;
    }

    if (fm is null || string.IsNullOrWhiteSpace(fm.Slug) || string.IsNullOrWhiteSpace(fm.Title))
      return null;

    var bodyMd = match.Groups[2].Value.TrimStart();
    var bodyHtml = Markdown.ToHtml(bodyMd, MdPipeline);

    var examples = (fm.Examples ?? [])
      .Select(
        e => new ComponentExampleModel(
          string.IsNullOrWhiteSpace(e.Id) ? "example" : e.Id,
          string.IsNullOrWhiteSpace(e.Title) ? "Example" : e.Title,
          e.PreviewHtml ?? "",
          e.Nunjucks ?? "",
          e.Html ?? "",
          e.AspNet ?? ""))
      .ToList();

    var contents = BuildContents(examples, bodyHtml);

    return new ComponentPageModel(
      fm.Title,
      fm.Slug,
      fm.Status ?? "Beta",
      fm.DfeVersion ?? "",
      string.IsNullOrWhiteSpace(fm.AvailableFrom) ? "3.0.0" : fm.AvailableFrom.Trim(),
      fm.GovukFrontend ?? "",
      fm.Javascript ?? "No",
      fm.Summary ?? "",
      bodyHtml,
      examples,
      contents);
  }

  private static IReadOnlyList<ComponentTocItem> BuildContents(
    IReadOnlyList<ComponentExampleModel> examples,
    string bodyHtml)
  {
    var list = new List<ComponentTocItem>
    {
      new(2, "Overview", "overview")
    };

    foreach (var ex in examples)
    {
      var idPart = string.IsNullOrWhiteSpace(ex.Id) ? "example" : ex.Id.Trim();
      var title = string.IsNullOrWhiteSpace(ex.Title) ? "Example" : ex.Title.Trim();
      list.Add(new ComponentTocItem(2, title, $"example-{idPart}-title"));
    }

    foreach (Match m in BodyHeadingRx.Matches(bodyHtml))
    {
      var level = int.Parse(m.Groups[1].Value, System.Globalization.CultureInfo.InvariantCulture);
      var anchorId = m.Groups[2].Value;
      var inner = m.Groups[3].Value;
      var text = WebUtility.HtmlDecode(Regex.Replace(inner, "<[^>]+>", string.Empty)).Trim();
      if (string.IsNullOrEmpty(text))
        continue;
      list.Add(new ComponentTocItem(level, text, anchorId));
    }

    return list;
  }

  private static string StripMarkdown(string? md)
  {
    if (string.IsNullOrWhiteSpace(md))
      return "";
    var plain = Regex.Replace(md, @"\[([^\]]+)\]\([^)]+\)", "$1");
    plain = Regex.Replace(plain, @"[#*_`]", "");
    plain = plain.Trim();
    return plain.Length > 160 ? plain[..160] + "…" : plain;
  }
}
