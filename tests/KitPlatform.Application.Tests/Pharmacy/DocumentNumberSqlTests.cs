using System.Text.RegularExpressions;
using KitPlatform.Packs.Pharmacy.Infrastructure;
using Xunit;

namespace KitPlatform.Application.Tests.Pharmacy;

public sealed class DocumentNumberSqlTests
{
    [Fact]
    public void Next_number_passes_the_highest_issued_number_not_only_the_row_count()
    {
        var sql = DocumentNumberSql.NextSequence("sales_orders");
        Assert.Contains("GREATEST(COUNT(*)", sql);
        Assert.Contains("MAX(substring(order_number FROM @Pattern)::bigint)", sql);
    }

    [Theory]
    [InlineData("SO-001526", true)]
    [InlineData("SO-1000000", true)]
    [InlineData("POS-DEMO-REP01", false)]
    [InlineData("XSO-000001", false)]
    public void Pattern_ignores_numbers_from_other_sources(string number, bool expected) =>
        Assert.Equal(expected, Regex.IsMatch(number, DocumentNumberSql.Pattern("SO")));

    [Fact]
    public void Unknown_table_is_rejected() =>
        Assert.Throws<ArgumentOutOfRangeException>(() => DocumentNumberSql.NextSequence("users"));
}
