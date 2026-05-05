using Dfe.Frontend.Preview.Web.Models;

namespace Dfe.Frontend.Preview.Web.Services;

public interface IComponentCatalog
{
  IReadOnlyList<ComponentSummary> ListSummaries();
  ComponentPageModel? Get(string slug);
}
