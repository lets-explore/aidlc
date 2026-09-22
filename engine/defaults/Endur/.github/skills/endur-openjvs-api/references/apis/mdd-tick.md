# MddTick

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class MddTick extends OIntPtr`

This class provides all the functions associated with Real Time Market Data.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static MddTick wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `UnRegisterProducer`

```java
public int UnRegisterProducer()
```

Un-registers a producer from all MDD modules.

**Returns:** TRUE (1) if able to send a deregistration message to MDD, FALSE (0) otherwise.

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** NTK_MDDTICK_UnRegisterProducer

### `ClearAllImages`

```java
public void ClearAllImages()
```

This will clear all images from the MDDTICK internal image table.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_ClearAllImages

### `ClearTickerImage`

```java
public void ClearTickerImage()
```

This will clear the current ticker set by MDDTICK_SetTicker() from the MDDTICK internal image table. PREREQUISITES: A valid MDD Tick is needed.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_ClearTickerImage

### `ClearCurrentTicker`

```java
public void ClearCurrentTicker()
```

This will clear all data set for the current working ticker. This function will clear all data set by the following functions: MDDTICK_SetTicker MDDTICK_SetTimeStamp MDDTICK_AppendField

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_ClearCurrentTicker

### `SetMsgType`

```java
public int SetMsgType(int msgtype)
```

Sets the current ticker with the message type passed. MDO_MSGTYPE_ENUM can be 1 of the following 3 values... MDO_MSGTYPE_NODATA ? Used for requests. MDO_MSGTYPE_IMAGE - Used to publish initial data. MDO_MSGTYPE_UPDATE - Used to publish ticker updates.

**Parameters**
- msgtype - MDO_MSGTYPE_ENUM integer value.

**Returns:** TRUE (1) if the data was added to the current ticker, FALSE (0) otherwise.

**Throws**
- OException - This function will throw exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_SetMsgType

### `SetTicker`

```java
public int SetTicker(java.lang.String ticker)
```

Sets the current ticker name. PREREQUISITES: A valid MDD Tick is needed. ASSOCIATED_GUI_PROCESS: In order for a ticker to be published to the MDD module, the ticker should be defined in the Market Data Objects. See mdo setup in Admin Manager for more information.

**Parameters**
- ticker - name of the ticker

**Returns:** TRUE (1) if the data was added to the tick Table, FALSE (0) otherwise.

**AvsFunction:** NTK_MDDTICK_SetTicker

### `SetTimeStamp`

```java
public void SetTimeStamp()
```

Sets the current ticker with the current OLF application time. PREREQUISITES: A valid MDD Tick is needed. SPECIFIC_CONTEXT: The timestamp used is from the OLF Enterprise application, and does not represent the Toolkit applications run site time.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_SetTimeStamp

### `PublishTick`

```java
public int PublishTick()
```

Publishes the current MDDTICK ticker to all OLF MDD modules. This function Broadcasts data across a Network to all MDD modules. The current ticker information that is published is what has been set by the last call to the following functions: MDDTICK_SetTicker (); MDDTICK_SetTimeStamp (); MDDTICK_AppendField (). In order to clear the current ticker information for publishing another ticker, MDDTICK_ClearCurrentTicker () should be called before MDDTICK_SetTicker () is called again. PREREQUISITES: A valid MDD Tick is needed.

**Returns:** TRUE (1) if the data was Published to the Network, FALSE (0) otherwise.

**Throws**
- OException - This function will throw exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_PublishTick

### `AppendField`

```java
public int AppendField(int field_type, double value)
```

Adds a field type and value pair to the current ticker. PREREQUISITES: A valid MDD Tick is needed. ASSOCIATED_GUI_PROCESS: The field type(s) should be defined in the Market Data Objects. See mdo setup in Admin Manager for more information.

**Parameters**
- field_type -
- value -

**Returns:** TRUE (1) if the data was added to the current ticker, FALSE (0) otherwise.

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** NTK_MDDTICK_AppendField

### `GetProducerId`

```java
public int GetProducerId()
```

Gets the producer id associated with the current ticker.

**Returns:** The producer id.

**Throws**
- OException - This function will throw exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_GetProducerId

### `GetFeedId`

```java
public int GetFeedId()
```

Gets the feed id associated with the current ticker. PREREQUISITES: A valid MDD Tick is needed.

**Returns:** The feed id.

**Throws**
- OException - This function will throw exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_GetFeedId

### `GetTicker`

```java
public java.lang.String GetTicker()
```

Gets the ticker name associated with the current MDDticker. PREREQUISITES: A valid MDD Tick is needed.

**Returns:** The ticker name.

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** NTK_MDDTICK_GetTicker

### `SetStatus`

```java
public void SetStatus( MDO_STATUS_ENUM status)
```

Sets the current ticker with the status passed. PREREQUISITES: A valid MDD Tick is needed.

**Parameters**
- status - an MDO_STATUS_ENUM. MDO_ STATUS _ENUM can be 1 of the following 6 values... MDO_STATUS_DATA_OK - Use for ticker updates MDO_STATUS_DATA_STALE - Use to indicate that the data is old MDO_STATUS_DATA_CLOSED - Use if ticker indicates it is down MDO_STATUS_DATA_NAK - Use if ticker indicates it is down MDO_STATUS_SRC_FEED_DOWN - Use to indicate that the ticker feed is down MDO_STATUS_SRC_FEED_UP - Use to indicate that the ticker feed is up

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_SetStatus

### `GetImageTable`

```java
public Table GetImageTable()
```

Retrieves a copy of the image table which contains all the current values for all the tickers that have been published. PREREQUISITES: A valid MDD Tick is needed.

**Returns:** Table Pointer for the copy of the image table.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_GetImageTable

### `GetProducerNameFromProducerId`

```java
public static java.lang.String GetProducerNameFromProducerId(int producer_id)
```

Gets the producer name associated with a given producer id. ASSOCIATED_GUI_PROCESS: The producer id is defined in Market Data Producer Definitions. See mdo setup in Admin Manager for more information. This function is provided for display purposes, the producer name is not needed for any MDDTICK functionality.

**Parameters**
- producer_id - A valid producer id.

**Returns:** Returns the associated producer name upon success, NULL otherwise.

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** NTK_MDDTICK_GetProducerNameFromProducerId

### `GetProducerIdFromProducerName`

```java
public static int GetProducerIdFromProducerName(java.lang.String producer)
```

Gets the producer id associated with a given producer name.

**Parameters**
- producer - A valid producer name

**Returns:** Returns the associated producer id upon success, 0 otherwise.

**Throws**
- OException - The function will throw an exception when called from a plugin.

**AvsFunction:** NTK_MDDTICK_GetProducerIdFromProducerName

### `RegisterProducer`

```java
public static MddTick RegisterProducer(int producer_id, IMddTickRegisterProducerCallback func)
```

Registers a producer with a callback function.

**Parameters**
- producer_id - A valid producer id.
- func - MDDTICK_REG_PRODUCER callback function

**Returns:** return a MDDTick after the registration.

**Throws**
- OException - This function will throw an exception if called from a plugin.

**AvsFunction:** NTK_MDDTICK_RegisterProducer

## Source examples

No source example documented.

## Provenance

Embedded pages: `MddTick.html`, `MddTick_1.html`
