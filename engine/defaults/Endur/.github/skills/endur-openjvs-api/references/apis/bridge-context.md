# BridgeContext

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class BridgeContext extends OIntPtr implements java.lang.AutoCloseable`

BridgeContext objectt is used to send bridge request

## Constructors

### `BridgeContext`

```java
public BridgeContext() throws OException
```

No description documented.

**Throws**
- OException

## Methods

### `wrapCPtr`

```java
public static BridgeContext wrapCPtr(long cPtr, boolean ownPtr)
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

### `destroy`

```java
public void destroy() throws OException
```

No description documented.

**Throws**
- OException

### `setBridgeName`

```java
public void setBridgeName(java.lang.String bridge_name) throws OException
```

Set the bridge name on BridgeContext Object. There is no getter for this method because this is an outbound request. For more information on using this method refer to Connex Lite User Guide. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- bridge_name - The bridge context bridge name to apply

**Throws**
- OException

**AvsFunction:** bridge_context_set_bridge_name

**Example:** package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } } }

### `setMessageCorrelationId`

```java
public void setMessageCorrelationId(java.lang.String msg_correlation_id) throws OException
```

This method sets the msg correlation ID on BridgeContext Object. Message correlation ID is used by Connex framework to uniquely identify this message. There is no getter for this method because this is an outbound request. For more information on using this method refer to Connex Lite User Guide. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- msg_correlation_id - The msg correlation ID

**Throws**
- OException

**AvsFunction:** bridge_context_set_msg_correlation_id

**Example:** package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } } }

### `setDestinationName`

```java
public OLF_RETURN_CODE setDestinationName(java.lang.String destination_name) throws OException
```

This method sets the destinaion name on a BridgeContext Object. There is no getter for this method because this is an outbound request. For more information on using this method refer to Connex Lite User Guide. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- destination_name - The destination name to be set on the BridgeContext object.

**Returns:** Retuns OLF_RETURN_SUCCEED on success and error on failure.

**Throws**
- OException

**AvsFunction:** bridge_context_set_destination_name

**Example:** package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } } }

### `addProperty`

```java
public OLF_RETURN_CODE addProperty(java.lang.String name, java.lang.String value) throws OException
```

This method adds a custom property to the queue message. For more information on using this method refer to Connex Lite User Guide. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- name - The property name
- value - The property value

**Returns:** returns OLF_RETURN_SUCCEED on success, otherwise an OLF_RETURN_INVALID_ARG if a bridge context standard property was provided.

**Throws**
- OException

**AvsFunction:** bridge_context_add_property

**Example:** package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } } }

### `addHeaderProperty`

```java
public OLF_RETURN_CODE addHeaderProperty(java.lang.String name, java.lang.String value) throws OException
```

Adds specific header property to the message. This will prepend the property with special prefix. If the bridge supports, property will be added to the appropriate header of the outgoing message, otherwise it will remain as a regular property enriched with the prefix. For more information on using this method refer to Connex Lite User Guide. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- name - The property name
- value - The property value

**Returns:** return OLF_RETURN_SUCCEED on success, otherwise an OLF_RETURN_INVALID_ARG if a bridge context standard property was provided.

**Throws**
- OException

**AvsFunction:** bridge_context_add_header_property

**Example:** package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } } }

### `create`

```java
public static BridgeContext create() throws OException
```

This method will create new BridgeContextObject. For more information on using this method refer to Connex Lite User Guide. MINIMUM_SYSTEM_VERSION: V17

**Returns:** Returns BridgeContext object on success, NULL on failure

**Throws**
- OException

**AvsFunction:** bridge_context_new

**Example:** package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } } }

## Source examples

```java
package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); new OException(ex.getMessage()); } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } } }
```

## Provenance

Embedded pages: `BridgeContext.html`, `BridgeContext_1.html`
