# BridgeResponse

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class BridgeResponse extends OIntPtr implements java.lang.AutoCloseable`

BridgeResponse object returned after synchronous bridge request

## Constructors

### `BridgeResponse`

```java
public BridgeResponse() throws OException
```

No description documented.

**Throws**
- OException

## Methods

### `wrapCPtr`

```java
public static BridgeResponse wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `getPayload`

```java
public java.lang.String getPayload() throws OException
```

No description documented.

**Throws**
- OException

### `getStatusCode`

```java
public int getStatusCode() throws OException
```

This method is used to get the external response status code from BridgeResponse object. There is no setter for this method because BridgeResponse object is generated internally by delivery acknowledgement. MINIMUM_SYSTEM_VERSION: V19 Example: package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("RestBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); int extStatusCode = bridgeResponseObj.getStatusCode(); if(extStatusCode >= 200 && extStatusCode < 300) { OConsole.print(" The message sent successfully with a return respose code :"+ extStatusCode); } } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); throw ex; } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); throw ex; } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } }

**Throws**
- OException

### `destroy`

```java
public void destroy() throws OException
```

No description documented.

**Throws**
- OException

## Source examples

```java
package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("RestBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); int extStatusCode = bridgeResponseObj.getStatusCode(); if(extStatusCode >= 200 && extStatusCode < 300) { OConsole.print(" The message sent successfully with a return respose code :"+ extStatusCode); } } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); throw ex; } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); throw ex; } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } }
```

## Provenance

Embedded pages: `BridgeResponse.html`, `BridgeResponse_1.html`
