namespace KitPlatform.Packs.Pharmacy.Infrastructure;

/// <summary>
/// Số chứng từ kế tiếp: lớn hơn cả số dòng lẫn số cao nhất đã cấp.
/// Chỉ đếm dòng thì trùng số ngay khi tenant thiếu một dòng hoặc có chứng từ nhập từ nơi khác.
/// Câu lệnh không tự khoá: hai giao dịch cùng lúc vẫn do ràng buộc duy nhất của bảng chặn.
/// </summary>
internal static class DocumentNumberSql
{
    private static readonly Dictionary<string, string> NumberColumns = new(StringComparer.Ordinal)
    {
        ["sales_orders"] = "order_number",
        ["sales_returns"] = "return_number",
        ["sales_shifts"] = "shift_number",
        ["customer_payments"] = "payment_number",
        ["inventory_transfers"] = "transfer_number",
        ["inventory_adjustments"] = "adjustment_number",
        ["pack_pharmacy.electronic_prescriptions"] = "prescription_code",
    };

    /// <summary>Tham số: <c>@TenantId</c>, <c>@Pattern</c> (xem <see cref="Pattern"/>).</summary>
    public static string NextSequence(string tableName)
    {
        if (!NumberColumns.TryGetValue(tableName, out var column))
            throw new ArgumentOutOfRangeException(nameof(tableName), tableName, "Bảng chưa khai cột số chứng từ.");

        return $"""
            SELECT (GREATEST(COUNT(*), COALESCE(MAX(substring({column} FROM @Pattern)::bigint), 0)) + 1)::int
            FROM {tableName}
            WHERE tenant_id = @TenantId
            """;
    }

    public static string Pattern(string prefix) => $"^{prefix}-([0-9]{{1,9}})$";
}
