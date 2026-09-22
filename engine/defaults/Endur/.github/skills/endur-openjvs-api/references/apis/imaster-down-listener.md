# IMasterDownListener

**Package:** `com.olf.openjvs.toolkit`  
**Kind:** interface  
**Declaration:** `public interface IMasterDownListener extends IEventListener`

The listener interface for receiving masterDown events. The class that is interested in processing a masterDown event implements this interface, and the object created with that class is registered with a component using the component's addMasterDownListener method. When the masterDown event occurs, that object's appropriate method is invoked.

## Constructors

None documented.

## Methods

### `onMasterDown`

```java
void onMasterDown()
```

On master down event.

## Source examples

No source example documented.

## Provenance

Embedded pages: `IMasterDownListener.html`, `IMasterDownListener_1.html`
