// Type declarations for CSS imports
declare module '*.css' {
  const content: string
  export default content
}

declare module '*.css?module' {
  const classes: { readonly [key: string]: string }
  export default classes
}
