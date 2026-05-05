using System.Text.Encodings.Web;
using Dfe.Frontend.AspNetCore.TagHelpers;
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Xunit;

namespace Dfe.Frontend.AspNetCore.Tests;

public class DfeSubNavigationTagHelperTests
{
  [Fact]
  public async Task ProcessAsync_outputs_nav_ul_and_aria_label()
  {
    var helper = new DfeSubNavigationTagHelper { AriaLabel = "Sub navigation" };

    var ctx = new TagHelperContext(
      new TagHelperAttributeList(),
      new Dictionary<object, object>(),
      Guid.NewGuid().ToString("N"));

    var output = new TagHelperOutput(
      "dfe-sub-navigation",
      new TagHelperAttributeList(),
      (_, _) =>
      {
        var content = new DefaultTagHelperContent();
        content.SetHtmlContent(
          """<li class="dfe-f-sub-navigation__item"><a class="dfe-f-sub-navigation__link govuk-link" href="/a">A</a></li>""");
        return Task.FromResult<TagHelperContent>(content);
      });

    await helper.ProcessAsync(ctx, output);

    Assert.Equal("nav", output.TagName);
    Assert.Contains("dfe-f-sub-navigation", output.Attributes["class"].Value.ToString(), StringComparison.Ordinal);
    Assert.Equal("Sub navigation", output.Attributes["aria-label"].Value.ToString());

    var html = output.Content.GetContent();
    Assert.Contains("""<ul class="dfe-f-sub-navigation__list">""", html, StringComparison.Ordinal);
    Assert.Contains("dfe-f-sub-navigation__item", html, StringComparison.Ordinal);
    Assert.Contains("</ul>", html, StringComparison.Ordinal);
  }

  [Fact]
  public void Process_outputs_li_link_and_current()
  {
    var helper = new DfeSubNavigationItemTagHelper
    {
      Href = "#1",
      Text = "Nav item 1",
      Current = true
    };

    var ctx = new TagHelperContext(
      new TagHelperAttributeList(),
      new Dictionary<object, object>(),
      Guid.NewGuid().ToString("N"));

    var output = new TagHelperOutput(
      "dfe-sub-navigation-item",
      new TagHelperAttributeList(),
      (bool useCachedResult, HtmlEncoder encoder) =>
        Task.FromResult<TagHelperContent>(new DefaultTagHelperContent()));

    helper.Process(ctx, output);

    Assert.Equal("li", output.TagName);
    var html = output.Content.GetContent();
    Assert.Contains("href=\"#1\"", html, StringComparison.Ordinal);
    Assert.Contains("Nav item 1", html, StringComparison.Ordinal);
    Assert.Contains("aria-current=\"page\"", html, StringComparison.Ordinal);
    Assert.Contains("dfe-f-sub-navigation__link", html, StringComparison.Ordinal);
  }

  [Fact]
  public void Process_encodes_href_and_text()
  {
    var helper = new DfeSubNavigationItemTagHelper
    {
      Href = "/path?x=<\">",
      Text = "<script>",
      Current = false
    };

    var ctx = new TagHelperContext(
      new TagHelperAttributeList(),
      new Dictionary<object, object>(),
      Guid.NewGuid().ToString("N"));

    var output = new TagHelperOutput(
      "dfe-sub-navigation-item",
      new TagHelperAttributeList(),
      (bool useCachedResult, HtmlEncoder encoder) =>
        Task.FromResult<TagHelperContent>(new DefaultTagHelperContent()));

    helper.Process(ctx, output);

    var html = output.Content.GetContent();
    Assert.DoesNotContain("<script>", html, StringComparison.Ordinal);
    Assert.Contains("&lt;script&gt;", html, StringComparison.Ordinal);
    Assert.Contains("&lt;", html, StringComparison.Ordinal);
  }
}
