# IContainerContext

**Package:** `com.olf.openjvs`  
**Kind:** interface  
**Declaration:** `public interface IContainerContext`

This interface is what gets passed to the execute method of an OpenJvs plugin. It represents the methods and services available to the instance of the running OpenJVS plugin.

## Constructors

None documented.

## Methods

### `getReturnTable`

```java
Table getReturnTable()
```

Get a handle to the return parameter table. This table allows you to return data back to the OpenJVS runtime so that the runtime can consume the results of the plugin where applicable.

**Returns:** returns a Table object containg the return values set in the plugin

### `getArgumentsTable`

```java
Table getArgumentsTable()
```

Get a handle to the table containing the arguments representing specific data for the running instance of the plugin, for example portfolio or trades.

**Returns:** returns the arguments table containing the data passed to the plugin from the OpenJVS runtime

## Source examples

No source example documented.

## Provenance

Embedded pages: `IContainerContext.html`, `IContainerContext_1.html`
