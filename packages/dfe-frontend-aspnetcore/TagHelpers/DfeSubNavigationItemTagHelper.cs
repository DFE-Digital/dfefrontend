using System.Net;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Dfe.Frontend.AspNetCore.TagHelpers;

/// <summary>Renders one item (<c>li.dfe-f-sub-navigation__item</c>) inside <c>dfe-sub-navigation</c>.</summary>
[HtmlTargetElement("dfe-sub-navigation-item", ParentTag = "dfe-sub-navigation")]
public class DfeSubNavigationItemTagHelper : TagHelper
{
  [HtmlAttributeName("href")]
  public string Href { get; set; } = "";

  [HtmlAttributeName("text")]
  public string Text { get; set; } = "";

  /// <summary>When <c>true</c>, sets <c>aria-current="page"</c> on the link.</summary>
  [HtmlAttributeName("current")]
  public bool Current { get; set; }

  public override void Process(TagHelperContext context, TagHelperOutput output)
  {
    output.TagName = "li";
    output.Attributes.SetAttribute("class", "dfe-f-sub-navigation__item");

    var encodedHref = WebUtility.HtmlEncode(Href);
    var encodedText = WebUtility.HtmlEncode(Text);
    var ariaCurrent = Current ? " aria-current=\"page\"" : "";
    output.Content.SetHtmlContent(
      $"""<a class="dfe-f-sub-navigation__link govuk-link" href="{encodedHref}"{ariaCurrent}>{encodedText}</a>""");
    output.TagMode = TagMode.StartTagAndEndTag;
  }
}
