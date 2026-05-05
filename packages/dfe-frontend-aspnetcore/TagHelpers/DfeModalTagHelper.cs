using System.Net;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Dfe.Frontend.AspNetCore.TagHelpers;

/// <summary>
/// Native <c>&lt;dialog&gt;</c> modal with header (title + close), body, and optional footer.
/// Variants: <c>confirmation</c> (OK + Cancel, both secondary), <c>delete</c> (warning Delete + Cancel), <c>information</c> (close in header only).
/// </summary>
[HtmlTargetElement("dfe-modal")]
public class DfeModalTagHelper : TagHelper
{
  [HtmlAttributeName("id")]
  public string Id { get; set; } = "";

  [HtmlAttributeName("title")]
  public string Title { get; set; } = "";

  /// <summary>confirmation, delete, or information.</summary>
  [HtmlAttributeName("variant")]
  public string Variant { get; set; } = "confirmation";

  [HtmlAttributeName("text")]
  public string? Text { get; set; }

  [HtmlAttributeName("ok-text")]
  public string OkText { get; set; } = "OK";

  [HtmlAttributeName("cancel-text")]
  public string CancelText { get; set; } = "Cancel";

  [HtmlAttributeName("delete-text")]
  public string DeleteText { get; set; } = "Delete";

  public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
  {
    output.TagName = "dialog";
    output.TagMode = TagMode.StartTagAndEndTag;
    var idPrefix = WebUtility.HtmlEncode(Id);
    output.Attributes.SetAttribute("id", Id);
    output.Attributes.SetAttribute("class", "dfe-f-modal govuk-!-margin-0");
    output.Attributes.SetAttribute("tabindex", "-1");
    output.Attributes.SetAttribute("data-module", "dfe-f-modal");
    output.Attributes.SetAttribute("aria-labelledby", $"{idPrefix}-title");
    output.Attributes.SetAttribute("aria-modal", "true");
    output.Attributes.SetAttribute("role", "dialog");

    var inner = await output.GetChildContentAsync();
    var bodyFromChildren = inner.GetContent().Trim();
    string bodyHtml;
    if (!string.IsNullOrEmpty(bodyFromChildren))
      bodyHtml = bodyFromChildren;
    else if (!string.IsNullOrEmpty(Text))
      bodyHtml = $"<p class=\"govuk-body\">{WebUtility.HtmlEncode(Text)}</p>";
    else
      bodyHtml = "";

    var hasDescription = !string.IsNullOrEmpty(bodyHtml);
    if (hasDescription)
      output.Attributes.SetAttribute("aria-describedby", $"{idPrefix}-description");

    var v = Variant.Trim().ToLowerInvariant();
    var encTitle = WebUtility.HtmlEncode(Title);

    const string closeBtn =
      """<button type="button" class="dfe-f-modal__close" data-dfe-modal-close aria-label="Close"><span class="dfe-f-modal__close-x" aria-hidden="true">×</span></button>""";

    var bodySection = hasDescription
      ? $"""<div class="dfe-f-modal__body" id="{idPrefix}-description">{bodyHtml}</div>"""
      : """<div class="dfe-f-modal__body"></div>""";

    string footer;
    if (v == "information")
      footer = "";
    else if (v == "delete")
    {
      var d = WebUtility.HtmlEncode(DeleteText);
      var c = WebUtility.HtmlEncode(CancelText);
      footer =
        $"""<footer class="dfe-f-modal__footer"><button type="button" class="govuk-button govuk-button--warning" data-dfe-modal-close>{d}</button><button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>{c}</button></footer>""";
    }
    else
    {
      var ok = WebUtility.HtmlEncode(OkText);
      var ca = WebUtility.HtmlEncode(CancelText);
      footer =
        $"""<footer class="dfe-f-modal__footer"><button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>{ok}</button><button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>{ca}</button></footer>""";
    }

    output.Content.SetHtmlContent(
      $"""<div class="dfe-f-modal__panel"><header class="dfe-f-modal__header"><h2 id="{idPrefix}-title" class="govuk-heading-m dfe-f-modal__title">{encTitle}</h2>{closeBtn}</header>{bodySection}{footer}</div>""");
  }
}
