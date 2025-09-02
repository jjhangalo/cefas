export function formatPrice(value: number): string {
    return Intl.NumberFormat("pt-AO", {
        style: "currency",
        currency: "AOA",
        maximumFractionDigits: 2,
        currencyDisplay: "symbol",
    }).format(value);
}