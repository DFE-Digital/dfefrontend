namespace Dfe.Frontend.Preview.Web.Models;

/// <summary>Renders <c>dfe-f-side-navigation</c> for docs section lists and in-page TOCs.</summary>
public sealed class DocsSideNavModel
{
    public required string AriaLabel { get; init; }
    public required string Heading { get; init; }
    public required string PanelId { get; init; }
    public required IReadOnlyList<DocsSideNavLink> Links { get; init; }
}

public sealed class DocsSideNavLink
{
    public required string Href { get; init; }
    public required string Text { get; init; }
    public bool Current { get; init; }
}
