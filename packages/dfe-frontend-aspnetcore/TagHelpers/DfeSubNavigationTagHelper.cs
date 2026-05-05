using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Dfe.Frontend.AspNetCore.TagHelpers;

/// <summary>Renders a DfE sub navigation block (<c>nav.dfe-f-sub-navigation</c> + list). Use with <see cref="DfeSubNavigationItemTagHelper"/> children.</summary>
[HtmlTargetElement("dfe-sub-navigation")]
public class DfeSubNavigationTagHelper : TagHelper
{
  [HtmlAttributeName("aria-label")]
  public string? AriaLabel { get; set; }

  [HtmlAttributeName("class")]
  public string? CssClass { get; set; }

  public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
  {
    output.TagName = "nav";
    var navClass = string.IsNullOrWhiteSpace(CssClass)
      ? "dfe-f-sub-navigation"
      : $"dfe-f-sub-navigation {CssClass.Trim()}";
    output.Attributes.SetAttribute("class", navClass);
    if (!string.IsNullOrWhiteSpace(AriaLabel))
      output.Attributes.SetAttribute("aria-label", AriaLabel!);

    var childContent = await output.GetChildContentAsync();
    output.Content.SetHtmlContent(
      $"""<ul class="dfe-f-sub-navigation__list">{childContent.GetContent()}</ul>""");
    output.TagMode = TagMode.StartTagAndEndTag;
  }
}
