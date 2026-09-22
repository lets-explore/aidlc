# TableExceptionsAttribute

**Package:** `com.olf.openjvs`  
**Kind:** annotation type  
**Declaration:** `@Retention(value=RUNTIME) public @interface TableExceptionsAttribute`

This annotation type controls whether the Table class functions should throw exceptions on failure or return silently. To enable table exception on an OpenJVS plugin, the class implementing the IScript interface should be annotated with this annotation type. To turn table exception on for all script in a certain session without annotating each one of them, it is possible to use the operating system environment variable 'AB_ALLOW_TABLE_EXCEPTIONS' by setting to true.

## Constructors

None documented.

## Methods

None documented.

## Source examples

No source example documented.

## Provenance

Embedded pages: `TableExceptionsAttribute.html`, `TableExceptionsAttribute_1.html`
