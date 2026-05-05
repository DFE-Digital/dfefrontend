namespace Dfe.Frontend.Preview.Web.Models;

/// <summary>Standalone preview page for a single component example (opens in new tab).</summary>
/// <param name="ComponentSlug">When set to <c>masthead</c>, the preview renders only the example HTML full width (no padded wrapper — see ComponentExamplePreview view).</param>
public sealed record ComponentExamplePreviewModel(string WindowTitle, string PreviewHtml, string? ComponentSlug = null);
