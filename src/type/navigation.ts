export default interface Navigation {
    name: string;
    href: string;
    current: (path: string) => boolean;
}
