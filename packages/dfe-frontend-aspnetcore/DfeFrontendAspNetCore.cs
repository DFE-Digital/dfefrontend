namespace Dfe.Frontend.AspNetCore;

/// <summary>Entry point for registering the DfE Frontend Razor Class Library with MVC or Razor Pages.</summary>
public static class DfeFrontendAspNetCore
{
  /// <summary>The RCL assembly (tag helpers, Razor views, static web assets).</summary>
  /// <remarks>
  /// Register with MVC: <c>AddControllersWithViews().AddApplicationPart(DfeFrontendAspNetCore.Assembly)</c>,
  /// or Razor Pages: <c>AddRazorPages().AddApplicationPart(DfeFrontendAspNetCore.Assembly)</c>.
  /// </remarks>
  public static System.Reflection.Assembly Assembly => typeof(DfeFrontendAspNetCore).Assembly;
}
