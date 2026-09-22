# InitialPluginCategory

**Package:** `com.olf.openjvs`  
**Kind:** annotation type  
**Declaration:** `@Retention(value=RUNTIME) public @interface InitialPluginCategory`

This annotation allows user to assign a plugin category for newly created plugins in the database. This is only an initial category that can be changed later on via administrative means. The categories will be set only on the first time the plugin is saved to the database and will not be updated on subsequent saves (updates) of the same plugin. The categories are listed as an array of type SCRIPT_CATEGORY_ENUM .

## Constructors

None documented.

## Methods

None documented.

## Source examples

No source example documented.

## Provenance

Embedded pages: `InitialPluginCategory.html`, `InitialPluginCategory_1.html`
