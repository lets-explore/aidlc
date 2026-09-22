# BridgeDelivery

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class BridgeDelivery extends java.lang.Object`

Bridge delivery API class

## Constructors

### `BridgeDelivery`

```java
public BridgeDelivery()
```

No description documented.

## Methods

### `sendSyncMessage`

```java
public static BridgeResponse sendSyncMessage( BridgeContext bridgeCtx, java.lang.String payload, int timeout) throws OException , BridgeInternalException , BridgeTimeoutException
```

This will send synchronous string message to bridge. For more information on using this method refer to Connex Lite User Guide. MINIMUM_SYSTEM_VERSION: V19 Example: package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); throw ex; } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); throw ex; } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } }

**Parameters**
- bridge_ctx - The BridgeContext object
- payload - The payload to send to the bridge
- timeout - Timeout in milliseconds before the request will timeout

**Returns:** BridgeResponse object on success. On failure, throws OException , BridgeInternalException , BridgeTimeoutException

**Throws**
- OException
- BridgeInternalException
- BridgeTimeoutException

### `sendSyncMessage`

```java
public static BridgeResponse sendSyncMessage( BridgeContext bridgeCtx, OByteArray ba, int timeout) throws OException , BridgeInternalException , BridgeTimeoutException
```

This will send synchronous byte array message to bridge. For more information on using this method refer to Connex Lite User Guide. MINIMUM_SYSTEM_VERSION: V22 Example: package com.customer.testdirnode; import com.olf.openjvs.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.BridgeDelivery; public class TestDirNodeScript implements IScript { public void execute(IContainerContext context) throws OException { OByteArray ba = null; int nodeId = 0; int nodeVersion = 0; String nodeName = ""; // Note : full path to the file must be given. fileObjectRetrieveDataAsByteArray api will throw an exception when the path variable points to a folder String fullPathStr = "/User/Test/empty_character.docx"; try { // If you know the node id, then jsut set the value in the variable declaration above. if (nodeId <= 0 && fullPathStr != null && !fullPathStr.isEmpty()) { // Have a path and file name Table t = FileUtil.userFileGetNodeInfo(fullPathStr); nodeId = t.getInt("node_id", 1); nodeVersion = t.getInt("version", 1); nodeName = t.getString("node_name", 1); t.destroy(); } if (nodeId > 0) { OConsole.oprint("Node Id = " + nodeId + " version = " + nodeVersion); ba = FileUtil.fileObjectRetrieveDataAsByteArray(nodeId, nodeVersion); if (ba == null){ throw new OException ("Retrieved an empty byte array."); } } else { throw new OException ("Node Id must be greater than zero."); } } catch (OException oe) { throw new OException ("Error retrieving document from the 'Directory' - " + oe.getMessage()); } // Now lets send it out. BridgeContext bridgeCTX = null; String bridgeName = "file"; BridgeResponse bridgeResp = null; int timeout = 15000; // 15 seconds try { bridgeCTX = BridgeContext.create(); bridgeCTX.setBridgeName(bridgeName); // The Dir Node Name may not have an extension, so once, written out the file may need to be renamed, e.g. ABC to ABC.pdf // The directory cannot be specified here as this isset in the bridge properties. // In fact an error will be thrtown if there is a ':' in the destination name. bridgeCTX.setDestinationName(nodeName); // The correlation id must be set and will serve as the means to look through logs and uniquely identify the delivery of this document. bridgeCTX.setMessageCorrelationId(bridgeName + "." + nodeId + "." + nodeVersion); bridgeResp = BridgeDelivery.sendSyncBytesMessage(bridgeCTX, ba, timeout); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); throw ex; } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); throw ex; } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCTX != null) { bridgeCTX.destroy(); } if(bridgeResp != null) { bridgeResp.destroy(); } if (ba != null) { ba.dispose(); } } } }

**Parameters**
- bridge_ctx - The BridgeContext object
- ba - The OByteArray object with the byte array payload
- timeout - Timeout in milliseconds before the request will timeout

**Returns:** BridgeResponse object on success. On failure, throws OException , BridgeInternalException , BridgeTimeoutException

**Throws**
- OException
- BridgeInternalException
- BridgeTimeoutException

## Source examples

```java
package com.customer.connexlight; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.UtilBase; import com.olf.openjvs.fnd.BridgeDelivery; public class BridgeContextExample implements IScript { public void execute(IContainerContext context) throws OException { BridgeContext bridgeCtxObj = null; BridgeResponse bridgeResponseObj = null; try { // Create Bridge Object bridgeCtxObj = BridgeContext.create(); // Set Bridge Name bridgeCtxObj.setBridgeName("MQBridge"); // et Message Correlation Id bridgeCtxObj.setMessageCorrelationId("CorrelationID"); // Set Destination File Name only applicable to file bridge String fileName = "testfile.txt"; bridgeCtxObj.setDestinationName(fileName); // Set the Header Property which is only applicable for MQRFH bridgeCtxObj.addHeaderProperty("HeaderPropertyName", "HeaderPropertyValue"); // Set the Regular Message Property bridgeCtxObj.addProperty("CustomPropertyName", "CustomPropertyValue"); // Submit Bridge Request bridgeResponseObj = BridgeDelivery.sendSyncMessage(bridgeCtxObj, "Payload", 15000); String payLoad = bridgeResponseObj.getPayload(); OConsole.print(" Response Payload is : "+ payLoad ); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); throw ex; } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); throw ex; } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCtxObj != null) { bridgeCtxObj.destroy(); } if(bridgeResponseObj != null) { bridgeResponseObj.destroy(); } } }
```

```java
package com.customer.testdirnode; import com.olf.openjvs.*; import com.olf.openjvs.fnd.BridgeContext; import com.olf.openjvs.fnd.BridgeResponse; import com.olf.openjvs.fnd.BridgeDelivery; public class TestDirNodeScript implements IScript { public void execute(IContainerContext context) throws OException { OByteArray ba = null; int nodeId = 0; int nodeVersion = 0; String nodeName = ""; // Note : full path to the file must be given. fileObjectRetrieveDataAsByteArray api will throw an exception when the path variable points to a folder String fullPathStr = "/User/Test/empty_character.docx"; try { // If you know the node id, then jsut set the value in the variable declaration above. if (nodeId <= 0 && fullPathStr != null && !fullPathStr.isEmpty()) { // Have a path and file name Table t = FileUtil.userFileGetNodeInfo(fullPathStr); nodeId = t.getInt("node_id", 1); nodeVersion = t.getInt("version", 1); nodeName = t.getString("node_name", 1); t.destroy(); } if (nodeId > 0) { OConsole.oprint("Node Id = " + nodeId + " version = " + nodeVersion); ba = FileUtil.fileObjectRetrieveDataAsByteArray(nodeId, nodeVersion); if (ba == null){ throw new OException ("Retrieved an empty byte array."); } } else { throw new OException ("Node Id must be greater than zero."); } } catch (OException oe) { throw new OException ("Error retrieving document from the 'Directory' - " + oe.getMessage()); } // Now lets send it out. BridgeContext bridgeCTX = null; String bridgeName = "file"; BridgeResponse bridgeResp = null; int timeout = 15000; // 15 seconds try { bridgeCTX = BridgeContext.create(); bridgeCTX.setBridgeName(bridgeName); // The Dir Node Name may not have an extension, so once, written out the file may need to be renamed, e.g. ABC to ABC.pdf // The directory cannot be specified here as this isset in the bridge properties. // In fact an error will be thrtown if there is a ':' in the destination name. bridgeCTX.setDestinationName(nodeName); // The correlation id must be set and will serve as the means to look through logs and uniquely identify the delivery of this document. bridgeCTX.setMessageCorrelationId(bridgeName + "." + nodeId + "." + nodeVersion); bridgeResp = BridgeDelivery.sendSyncBytesMessage(bridgeCTX, ba, timeout); } catch (BridgeInternalException ex) { OConsole.print("Received Internal Exception : " + ex.getMessage() ); throw ex; } catch (BridgeTimeoutException ex) { OConsole.print("Received Timeout Exception : " + ex.getMessage() ); throw ex; } catch (OException ex) { OConsole.print("Received OLF Exception : " + ex.getMessage() ); throw ex; } finally { // Destroy bridge object if(bridgeCTX != null) { bridgeCTX.destroy(); } if(bridgeResp != null) { bridgeResp.destroy(); } if (ba != null) { ba.dispose(); } } } }
```

## Provenance

Embedded pages: `BridgeDelivery.html`, `BridgeDelivery_1.html`
