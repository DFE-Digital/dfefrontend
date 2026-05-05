using Dfe.Frontend.Preview.Web.Models;
using Dfe.Frontend.Preview.Web.Services;
using Microsoft.AspNetCore.Mvc;

namespace Dfe.Frontend.Preview.Web.Controllers;

public class ComponentsController(IComponentCatalog catalog) : Controller
{
  [HttpGet("/components")]
  public IActionResult Index()
  {
    ViewData["NavSection"] = "components";
    ViewData["Title"] = "Components";
    return View(catalog.ListSummaries());
  }

  [HttpGet("/components/{slug}")]
  public IActionResult Component(string slug)
  {
    var page = catalog.Get(slug);
    if (page is null)
      return NotFound();

    ViewData["NavSection"] = "components";
    ViewData["Title"] = page.Title;
    ViewData["AllComponentSummaries"] = catalog.ListSummaries();
    ViewData["AllComponentsCurrentSlug"] = page.Slug;
    ViewData["Breadcrumbs"] = new List<(string Text, string? Href)>
    {
      ("DfE Frontend", "/"),
      ("Components", "/components"),
      (page.Title, null)
    };
    return View(page);
  }

  /// <summary>Minimal full page for previewing one example (same assets as main docs).</summary>
  [HttpGet("/components/{slug}/example/{exampleId}/preview")]
  public IActionResult ComponentExamplePreview(string slug, string exampleId)
  {
    var page = catalog.Get(slug);
    if (page is null)
      return NotFound();

    var ex = page.Examples.FirstOrDefault(e =>
      string.Equals(e.Id, exampleId, StringComparison.OrdinalIgnoreCase));
    if (ex is null)
      return NotFound();

    ViewData["Title"] = $"{page.Title}: {ex.Title}";
    return View(new ComponentExamplePreviewModel($"{page.Title} — {ex.Title}", ex.PreviewHtml, slug));
  }
}
