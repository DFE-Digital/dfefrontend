namespace Dfe.Frontend.Preview.Web.Models;

/// <summary>YAML front matter for Content/components/*.md (deserialized).</summary>
public sealed class ComponentFrontMatter
{
  public string Title { get; set; } = "";
  public string Slug { get; set; } = "";
  public string? Status { get; set; }
  public string? AvailableFrom { get; set; }
  public string? DfeVersion { get; set; }
  public string? GovukFrontend { get; set; }
  public string? Javascript { get; set; }
  public string? Summary { get; set; }
  public List<ExampleFrontMatter>? Examples { get; set; }
}

public sealed class ExampleFrontMatter
{
  public string Id { get; set; } = "";
  public string Title { get; set; } = "";
  public string? PreviewHtml { get; set; }
  public string? Nunjucks { get; set; }
  public string? Html { get; set; }
  public string? AspNet { get; set; }
}
