namespace Dfe.Frontend.Preview.Web.Models;

public sealed record ComponentExampleModel(
  string Id,
  string Title,
  string PreviewHtml,
  string Nunjucks,
  string Html,
  string AspNet);

public sealed record ComponentPageModel(
  string Title,
  string Slug,
  string Status,
  string DfeVersion,
  string AvailableFrom,
  string GovukFrontend,
  string Javascript,
  string Summary,
  string BodyHtml,
  IReadOnlyList<ComponentExampleModel> Examples,
  IReadOnlyList<ComponentTocItem> Contents);
