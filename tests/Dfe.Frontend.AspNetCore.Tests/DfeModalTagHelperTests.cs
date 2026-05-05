using System.Text.Encodings.Web;
using Dfe.Frontend.AspNetCore.TagHelpers;
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Xunit;

namespace Dfe.Frontend.AspNetCore.Tests;

public class DfeModalTagHelperTests
{
  [Fact]
  public async Task ProcessAsync_confirmation_footer_and_close()
  {
    var helper = new DfeModalTagHelper
    {
      Id = "m1",
      Title = "Save?",
      Text = "Continue.",
      Variant = "confirmation",
      OkText = "Save",
      CancelText = "Cancel"
    };

    var ctx = new TagHelperContext(
      new TagHelperAttributeList(),
      new Dictionary<object, object>(),
      Guid.NewGuid().ToString("N"));

    var output = new TagHelperOutput(
      "dfe-modal",
      new TagHelperAttributeList(),
      (_, _) =>
        Task.FromResult<TagHelperContent>(new DefaultTagHelperContent()));

    await helper.ProcessAsync(ctx, output);

    Assert.Equal("dialog", output.TagName);
    var html = output.Content.GetContent();
    Assert.Contains("dfe-f-modal__header", html, StringComparison.Ordinal);
    Assert.Contains("dfe-f-modal__close", html, StringComparison.Ordinal);
    Assert.Contains("dfe-f-modal__footer", html, StringComparison.Ordinal);
    Assert.Contains("govuk-button--secondary", html, StringComparison.Ordinal);
    Assert.Contains("Save", html, StringComparison.Ordinal);
    Assert.Equal("m1-description", output.Attributes["aria-describedby"].Value.ToString());
  }

  [Fact]
  public async Task ProcessAsync_delete_uses_warning_button()
  {
    var helper = new DfeModalTagHelper
    {
      Id = "del",
      Title = "Delete?",
      Text = "Cannot undo.",
      Variant = "delete"
    };

    var ctx = new TagHelperContext(
      new TagHelperAttributeList(),
      new Dictionary<object, object>(),
      Guid.NewGuid().ToString("N"));

    var output = new TagHelperOutput(
      "dfe-modal",
      new TagHelperAttributeList(),
      (_, _) =>
        Task.FromResult<TagHelperContent>(new DefaultTagHelperContent()));

    await helper.ProcessAsync(ctx, output);

    var html = output.Content.GetContent();
    Assert.Contains("govuk-button--warning", html, StringComparison.Ordinal);
    Assert.Contains("Delete", html, StringComparison.Ordinal);
  }

  [Fact]
  public async Task ProcessAsync_information_has_no_footer()
  {
    var helper = new DfeModalTagHelper
    {
      Id = "info",
      Title = "Notice",
      Text = "Details here.",
      Variant = "information"
    };

    var ctx = new TagHelperContext(
      new TagHelperAttributeList(),
      new Dictionary<object, object>(),
      Guid.NewGuid().ToString("N"));

    var output = new TagHelperOutput(
      "dfe-modal",
      new TagHelperAttributeList(),
      (_, _) =>
        Task.FromResult<TagHelperContent>(new DefaultTagHelperContent()));

    await helper.ProcessAsync(ctx, output);

    var html = output.Content.GetContent();
    Assert.DoesNotContain("dfe-f-modal__footer", html, StringComparison.Ordinal);
    Assert.Contains("dfe-f-modal__close", html, StringComparison.Ordinal);
  }
}
