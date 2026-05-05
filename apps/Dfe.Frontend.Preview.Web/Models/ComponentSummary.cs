namespace Dfe.Frontend.Preview.Web.Models;

public sealed record ComponentSummary(
  string Slug,
  string Title,
  string Status,
  string Javascript,
  string Summary);
