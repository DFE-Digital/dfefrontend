using System.Net;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Dfe.Frontend.AspNetCore.TagHelpers;

/// <summary>Renders a DfE disclosure toggle (<c>div.dfe-f-toggle</c>).</summary>
[HtmlTargetElement("dfe-toggle")]
public class DfeToggleTagHelper : TagHelper
{
  [HtmlAttributeName("id")]
  public string Id { get; set; } = "";

  [HtmlAttributeName("title")]
  public string Title { get; set; } = "";

  [HtmlAttributeName("heading-level")]
  public int HeadingLevel { get; set; } = 2;

  [HtmlAttributeName("text")]
  public string? Text { get; set; }

  [HtmlAttributeName("open")]
  public bool Open { get; set; }

  public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
  {
    var child = await output.GetChildContentAsync();
    var innerHtml = child.IsEmptyOrWhiteSpace ? null : child.GetContent();

    var h = Math.Clamp(HeadingLevel, 1, 6);
    var headingTag = $"h{h}";
    var safeId = WebUtility.HtmlEncode(Id);
    var safeTitle = WebUtility.HtmlEncode(Title);
    var expanded = Open ? "true" : "false";
    var hiddenAttr = Open ? "" : " hidden";

    string bodyInner;
    if (innerHtml != null)
      bodyInner = innerHtml;
    else if (!string.IsNullOrEmpty(Text))
      bodyInner = $"<p>{WebUtility.HtmlEncode(Text)}</p>";
    else
      bodyInner = "";

    output.TagName = null;
    output.Content.SetHtmlContent(
      $"""<div class="dfe-f-toggle" data-module="dfe-f-toggle"><div class="dfe-f-toggle__title-wrapper"><{headingTag} class="dfe-f-toggle__heading"><button type="button" id="{safeId}-button" class="dfe-f-toggle__button" aria-expanded="{expanded}" aria-controls="{safeId}-content"><span class="dfe-f-toggle__icon" aria-hidden="true"></span><span class="dfe-f-toggle__title">{safeTitle}</span></button></{headingTag}></div><div id="{safeId}-content" class="dfe-f-toggle__content"{hiddenAttr}><div class="dfe-f-toggle__body govuk-body">{bodyInner}</div></div></div>""");
  }
}
