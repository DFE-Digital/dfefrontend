using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Dfe.Frontend.AspNetCore.TagHelpers;

/// <summary>Renders a DfE card (dfe-f-card).</summary>
[HtmlTargetElement("dfe-card")]
public class DfeCardTagHelper : TagHelper
{
  [HtmlAttributeName("heading")]
  public string Heading { get; set; } = "";

  [HtmlAttributeName("heading-level")]
  public int HeadingLevel { get; set; } = 2;

  [HtmlAttributeName("href")]
  public string? Href { get; set; }

  [HtmlAttributeName("text")]
  public string? Text { get; set; }

  [HtmlAttributeName("footer")]
  public string? Footer { get; set; }

  [HtmlAttributeName("footer-href")]
  public string? FooterHref { get; set; }

  public override void Process(TagHelperContext context, TagHelperOutput output)
  {
    output.TagName = "article";
    output.Attributes.SetAttribute("class", "dfe-f-card");
    var h = Math.Clamp(HeadingLevel, 1, 6);
    var headingTag = $"h{h}";
    var linkOrText = Href != null
      ? $"<a class=\"govuk-link dfe-f-card__link\" href=\"{System.Net.WebUtility.HtmlEncode(Href)}\">{System.Net.WebUtility.HtmlEncode(Heading)}</a>"
      : System.Net.WebUtility.HtmlEncode(Heading);
    var body = Text != null
      ? $"<p class=\"dfe-f-card__body govuk-body\">{System.Net.WebUtility.HtmlEncode(Text)}</p>"
      : "";

    string footer = "";
    if (Footer != null)
    {
      if (FooterHref != null)
      {
        footer =
          $"<footer class=\"dfe-f-card__footer\"><a class=\"govuk-link\" href=\"{System.Net.WebUtility.HtmlEncode(FooterHref)}\">{System.Net.WebUtility.HtmlEncode(Footer)}</a></footer>";
      }
      else
      {
        footer =
          $"<footer class=\"dfe-f-card__footer\"><p class=\"dfe-f-card__footer-text\">{System.Net.WebUtility.HtmlEncode(Footer)}</p></footer>";
      }
    }

    output.Content.SetHtmlContent(
      $"""<div class="dfe-f-card__inner"><header class="dfe-f-card__header"><{headingTag} class="govuk-heading-m dfe-f-card__heading">{linkOrText}</{headingTag}></header>{body}{footer}</div>""");
    output.TagMode = TagMode.StartTagAndEndTag;
  }
}
