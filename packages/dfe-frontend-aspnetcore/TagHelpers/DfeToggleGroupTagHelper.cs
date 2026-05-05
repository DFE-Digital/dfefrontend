using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Dfe.Frontend.AspNetCore.TagHelpers;

/// <summary>Renders expand/collapse-all controls and wraps child <see cref="DfeToggleTagHelper"/> panels (<c>div.dfe-f-toggle-group</c>).</summary>
[HtmlTargetElement("dfe-toggle-group")]
public class DfeToggleGroupTagHelper : TagHelper
{
  public override async Task ProcessAsync(TagHelperContext context, TagHelperOutput output)
  {
    var children = await output.GetChildContentAsync();

    output.TagName = null;
    output.Content.SetHtmlContent(
      """
      <div class="dfe-f-toggle-group" data-module="dfe-f-toggle-group">
        <div class="dfe-f-toggle-group__controls govuk-body-s">
          <button type="button" class="dfe-f-toggle-group__action" data-dfe-toggle-expand-all>Expand all</button>
          <span class="dfe-f-toggle-group__separator" aria-hidden="true"> · </span>
          <button type="button" class="dfe-f-toggle-group__action" data-dfe-toggle-collapse-all>Collapse all</button>
        </div>
        <div class="dfe-f-toggle-group__items">
      """
      + children.GetContent()
      + """
        </div>
      </div>
      """);
  }
}
