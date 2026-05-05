using Microsoft.AspNetCore.Mvc;

namespace Dfe.Frontend.Preview.Web.Controllers;

public class HomeController : Controller
{
  public IActionResult Index()
  {
    ViewData["Title"] = "DfE Frontend";
    ViewData["NavSection"] = "";
    return View();
  }

  public IActionResult Error() => View();
}
