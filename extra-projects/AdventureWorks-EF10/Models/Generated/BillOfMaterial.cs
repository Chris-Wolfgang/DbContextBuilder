using System;
using System.Collections.Generic;

using System.Diagnostics.CodeAnalysis;

namespace AdventureWorks.Models;

/// <summary>
/// Items required to make bicycles and bicycle subassemblies. It identifies the heirarchical relationship between a parent product and its components.
/// </summary>
[ExcludeFromCodeCoverage(Justification = "This is a test model and not part of the production code")]
public partial record BillOfMaterial
{
    /// <summary>
    /// Primary key for BillOfMaterials records.
    /// </summary>
    public int BillOfMaterialsId { get; set; }

    /// <summary>
    /// Parent product identification number. Foreign key to Product.ProductID.
    /// </summary>
    public int? ProductAssemblyId { get; set; }

    /// <summary>
    /// Component identification number. Foreign key to Product.ProductID.
    /// </summary>
    public int ComponentId { get; set; }

    /// <summary>
    /// Date the component started being used in the assembly item.
    /// </summary>
    public DateTime StartDate { get; set; }

    /// <summary>
    /// Date the component stopped being used in the assembly item.
    /// </summary>
    public DateTime? EndDate { get; set; }

    /// <summary>
    /// Standard code identifying the unit of measure for the quantity.
    /// </summary>
    public string UnitMeasureCode { get; set; }

    /// <summary>
    /// Indicates the depth the component is from its parent (AssemblyID).
    /// </summary>
    public short Bomlevel { get; set; }

    /// <summary>
    /// Quantity of the component needed to create the assembly.
    /// </summary>
    public decimal PerAssemblyQty { get; set; }

    /// <summary>
    /// Date and time the record was last updated.
    /// </summary>
    public DateTime ModifiedDate { get; set; }

    public virtual Product Component { get; set; }

    public virtual Product ProductAssembly { get; set; }

    public virtual UnitMeasure UnitMeasureCodeNavigation { get; set; }
}
