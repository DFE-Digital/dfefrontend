using System.Text.Encodings.Web;
using Dfe.Frontend.AspNetCore.TagHelpers;
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Xunit;

namespace Dfe.Frontend.AspNetCore.Tests;

public class DfeCardTagHelperTests
{
  [Fact]
  public void Process_outputs_article_with_heading_and_encoded_text()
  {
    var helper = new DfeCardTagHelper
    {
      Heading = "Services",
      HeadingLevel = 2,
      Text = "About the service.",
      Href = "/services"
    };

    var ctx = new TagHelperContext(
      new TagHelperAttributeList(),
      new Dictionary<object, object>(),
      Guid.NewGuid().ToString("N"));

    var output = new TagHelperOutput(
      "dfe-card",
      new TagHelperAttributeList(),
      (bool useCachedResult, HtmlEncoder encoder) =>
        Task.FromResult<TagHelperContent>(new DefaultTagHelperContent()));

    helper.Process(ctx, output);

    Assert.Equal("article", output.TagName);
    Assert.True(output.Attributes.ContainsName("class"));
    var html = output.Content.GetContent();
    Assert.Contains("dfe-f-card", html, StringComparison.Ordinal);
    Assert.Contains("dfe-f-card__inner", html, StringComparison.Ordinal);
    Assert.Contains("dfe-f-card__header", html, StringComparison.Ordinal);
    Assert.Contains("govuk-heading-m", html, StringComparison.Ordinal);
    Assert.Contains("Services", html, StringComparison.Ordinal);
    Assert.Contains("dfe-f-card__body govuk-body", html, StringComparison.Ordinal);
    Assert.Contains("About the service.", html, StringComparison.Ordinal);
    Assert.Contains("/services", html, StringComparison.Ordinal);
  }

  [Fact]
  public void Process_outputs_footer_with_optional_link()
  {
    var helper = new DfeCardTagHelper
    {
      Heading = "Team",
      Text = "Details.",
      Footer = "Profile",
      FooterHref = "/people/1"
    };

    var ctx = new TagHelperContext(
      new TagHelperAttributeList(),
      new Dictionary<object, object>(),
      Guid.NewGuid().ToString("N"));

    var output = new TagHelperOutput(
      "dfe-card",
      new TagHelperAttributeList(),
      (bool useCachedResult, HtmlEncoder encoder) =>
        Task.FromResult<TagHelperContent>(new DefaultTagHelperContent()));

    helper.Process(ctx, output);

    var html = output.Content.GetContent();
    Assert.Contains("dfe-f-card__footer", html, StringComparison.Ordinal);
    Assert.Contains("/people/1", html, StringComparison.Ordinal);
    Assert.Contains("Profile", html, StringComparison.Ordinal);
  }
}
