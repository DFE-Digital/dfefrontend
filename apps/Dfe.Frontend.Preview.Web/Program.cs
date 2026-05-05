using Dfe.Frontend.AspNetCore;
using Dfe.Frontend.Preview.Web.Services;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IComponentCatalog, ComponentCatalog>();
builder.Services
  .AddControllersWithViews()
  .AddApplicationPart(DfeFrontendAspNetCore.Assembly);

var app = builder.Build();

if (app.Environment.IsDevelopment())
  app.UseDeveloperExceptionPage();
else
{
  app.UseExceptionHandler("/Home/Error");
  app.UseHsts();
  app.UseHttpsRedirection();
}

app.UseStaticFiles();
app.UseRouting();

// Former "How to" section: redirect old URLs to Getting started or technical documentation
app.MapGet("/how-to", () => Results.Redirect("/getting-started"));
app.MapGet("/how-to/packages", () => Results.Redirect("/getting-started"));
app.MapGet("/how-to/javascript", () => Results.Redirect("/getting-started/compiled-css-and-js"));
app.MapGet("/how-to/production", () => Results.Redirect("/getting-started/compiled-css-and-js"));
app.MapGet("/how-to/accessibility", () => Results.Redirect("/documentation#accessibility"));

app.MapControllerRoute("default", "{controller=Home}/{action=Index}/{id?}");
app.Run();
