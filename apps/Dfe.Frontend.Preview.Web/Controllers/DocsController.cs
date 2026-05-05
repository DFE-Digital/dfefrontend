using Microsoft.AspNetCore.Mvc;

namespace Dfe.Frontend.Preview.Web.Controllers;

/// <summary>Documentation sections — Getting started split into topic pages.</summary>
public class DocsController : Controller
{
  private static readonly List<(string Text, string? Href)> GettingStartedCrumbs =
    [("DfE Frontend", "/"), ("Getting started", "/getting-started")];

  private static readonly List<(string Text, string? Href)> StylesCrumbs =
    [("DfE Frontend", "/"), ("Styles", "/styles")];

  private static readonly List<(string Text, string? Href)> ContributingCrumbs =
    [("DfE Frontend", "/"), ("Contributing", "/contributing")];

  private static readonly List<(string Text, string? Href)> DocumentationCrumbs =
    [("DfE Frontend", "/"), ("Technical documentation", null)];

  /// <summary>Technical reference — packages, APIs, and compatibility (not the component catalogue).</summary>
  [HttpGet("documentation")]
  public IActionResult Documentation()
  {
    ViewData["NavSection"] = "documentation";
    ViewData["Title"] = "Technical documentation";
    ViewData["Breadcrumbs"] = DocumentationCrumbs.ToList();
    return View();
  }

  [HttpGet("getting-started")]
  public IActionResult GettingStarted()
  {
    ViewData["NavSection"] = "start";
    ViewData["Title"] = "Getting started";
    ViewData["GettingStartedPage"] = "overview";
    return View();
  }

  [HttpGet("getting-started/prototype-kit")]
  public IActionResult GettingStartedPrototypeKit()
  {
    ViewData["NavSection"] = "start";
    ViewData["Title"] = "GOV.UK Prototype Kit";
    ViewData["GettingStartedPage"] = "prototype-kit";
    ViewData["Breadcrumbs"] = GettingStartedCrumbs.Append(("GOV.UK Prototype Kit", null)).ToList();
    return View();
  }

  [HttpGet("getting-started/compiled-css-and-js")]
  public IActionResult GettingStartedCompiledCssJs()
  {
    ViewData["NavSection"] = "start";
    ViewData["Title"] = "Compiled CSS and JavaScript";
    ViewData["GettingStartedPage"] = "compiled";
    ViewData["Breadcrumbs"] = GettingStartedCrumbs.Append(("Compiled CSS and JavaScript", null)).ToList();
    return View();
  }

  [HttpGet("getting-started/aspnet-core")]
  public IActionResult GettingStartedAspNetCore()
  {
    ViewData["NavSection"] = "start";
    ViewData["Title"] = "ASP.NET Core";
    ViewData["GettingStartedPage"] = "aspnet";
    ViewData["Breadcrumbs"] = GettingStartedCrumbs.Append(("ASP.NET Core", null)).ToList();
    return View();
  }

  [HttpGet("styles")]
  public IActionResult Styles()
  {
    ViewData["NavSection"] = "styles";
    ViewData["Title"] = "Styles";
    ViewData["StylesPage"] = "overview";
    return View();
  }

  [HttpGet("styles/brand-and-colours")]
  public IActionResult StylesBrandAndColours()
  {
    ViewData["NavSection"] = "styles";
    ViewData["Title"] = "Brand and colours";
    ViewData["StylesPage"] = "brand";
    ViewData["Breadcrumbs"] = StylesCrumbs.Append(("Brand and colours", null)).ToList();
    return View();
  }

  [HttpGet("styles/typography")]
  public IActionResult StylesTypography()
  {
    ViewData["NavSection"] = "styles";
    ViewData["Title"] = "Typography";
    ViewData["StylesPage"] = "typography";
    ViewData["Breadcrumbs"] = StylesCrumbs.Append(("Typography", null)).ToList();
    return View();
  }

  [HttpGet("styles/spacing-and-layout")]
  public IActionResult StylesSpacingAndLayout()
  {
    ViewData["NavSection"] = "styles";
    ViewData["Title"] = "Spacing and layout";
    ViewData["StylesPage"] = "spacing";
    ViewData["Breadcrumbs"] = StylesCrumbs.Append(("Spacing and layout", null)).ToList();
    return View();
  }

  [HttpGet("styles/utilities")]
  public IActionResult StylesUtilities()
  {
    ViewData["NavSection"] = "styles";
    ViewData["Title"] = "Utilities";
    ViewData["StylesPage"] = "utilities";
    ViewData["Breadcrumbs"] = StylesCrumbs.Append(("Utilities", null)).ToList();
    return View();
  }

  [HttpGet("styles/icons")]
  public IActionResult StylesIcons()
  {
    ViewData["NavSection"] = "styles";
    ViewData["Title"] = "Icons";
    ViewData["StylesPage"] = "icons";
    ViewData["Breadcrumbs"] = StylesCrumbs.Append(("Icons", null)).ToList();
    return View();
  }

  [HttpGet("styles/sass")]
  public IActionResult StylesSass()
  {
    ViewData["NavSection"] = "styles";
    ViewData["Title"] = "Sass API";
    ViewData["StylesPage"] = "sass";
    ViewData["Breadcrumbs"] = StylesCrumbs.Append(("Sass API", null)).ToList();
    return View();
  }

  [HttpGet("patterns")]
  public IActionResult Patterns()
  {
    ViewData["NavSection"] = "patterns";
    ViewData["Title"] = "Patterns";
    ViewData["PatternsPage"] = "overview";
    return View();
  }

  /// <summary>Accessibility expectations for services live under Technical documentation.</summary>
  [HttpGet("accessibility-testing")]
  public IActionResult AccessibilityTesting() =>
      RedirectPermanent("/documentation#accessibility");

  [HttpGet("contributing")]
  public IActionResult Contributing()
  {
    ViewData["NavSection"] = "contributing";
    ViewData["Title"] = "Contributing";
    ViewData["ContributingPage"] = "overview";
    return View();
  }

  [HttpGet("contributing/frontend-standards")]
  public IActionResult ContributingFrontendStandards()
  {
    ViewData["NavSection"] = "contributing";
    ViewData["Title"] = "Frontend standards";
    ViewData["ContributingPage"] = "standards";
    ViewData["Breadcrumbs"] = ContributingCrumbs.Append(("Frontend standards", null)).ToList();
    return View();
  }

  /// <summary>Accessibility contributor guidance now lives under Technical documentation.</summary>
  [HttpGet("contributing/accessibility")]
  public IActionResult ContributingAccessibility() =>
      RedirectPermanent("/documentation#accessibility");

  /// <summary>Tests contributor guidance now lives under Technical documentation.</summary>
  [HttpGet("contributing/tests")]
  public IActionResult ContributingTests() =>
      RedirectPermanent("/documentation#tests");

  [HttpGet("contributing/priorities")]
  public IActionResult ContributingPriorities()
  {
    ViewData["NavSection"] = "contributing";
    ViewData["Title"] = "Priorities";
    ViewData["ContributingPage"] = "priorities";
    ViewData["Breadcrumbs"] = ContributingCrumbs.Append(("Priorities", null)).ToList();
    return View();
  }

  [HttpGet("contributing/process")]
  public IActionResult ContributingProcess()
  {
    ViewData["NavSection"] = "contributing";
    ViewData["Title"] = "Contribution process";
    ViewData["ContributingPage"] = "process";
    ViewData["Breadcrumbs"] = ContributingCrumbs.Append(("Contribution process", null)).ToList();
    return View();
  }

  /// <summary>Working in the repository guidance now lives under Technical documentation.</summary>
  [HttpGet("contributing/working-in-the-repo")]
  public IActionResult ContributingWorkingInTheRepo() =>
      RedirectPermanent("/documentation#working-in-the-repository");

  private IActionResult Placeholder(string navKey, string title)
  {
    ViewData["NavSection"] = navKey;
    ViewData["Title"] = title;
    return View("SectionPlaceholder");
  }
}
