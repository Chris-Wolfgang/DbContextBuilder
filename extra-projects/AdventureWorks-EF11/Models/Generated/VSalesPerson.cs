using System;
using System.Collections.Generic;

using System.Diagnostics.CodeAnalysis;

namespace AdventureWorks.Models;

[ExcludeFromCodeCoverage(Justification = "This is a test model and not part of the production code")]
public partial record VSalesPerson
{
    public int BusinessEntityId { get; set; }

    public string Title { get; set; }

    public string FirstName { get; set; }

    public string MiddleName { get; set; }

    public string LastName { get; set; }

    public string Suffix { get; set; }

    public string JobTitle { get; set; }

    public string PhoneNumber { get; set; }

    public string PhoneNumberType { get; set; }

    public string EmailAddress { get; set; }

    public int EmailPromotion { get; set; }

    public string AddressLine1 { get; set; }

    public string AddressLine2 { get; set; }

    public string City { get; set; }

    public string StateProvinceName { get; set; }

    public string PostalCode { get; set; }

    public string CountryRegionName { get; set; }

    public string TerritoryName { get; set; }

    public string TerritoryGroup { get; set; }

    public decimal? SalesQuota { get; set; }

    public decimal SalesYtd { get; set; }

    public decimal SalesLastYear { get; set; }
}
