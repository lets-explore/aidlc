# MTSRecon

**Package:** `com.olf.openjvs.mts`  
**Kind:** class  
**Declaration:** `public class MTSRecon extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class provides access to MTSRecon object functionality where user can update event and document logs with recon statuses.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static MTSRecon wrapCPtr(long cPtr, boolean ownPtr)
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

### `clear`

```java
public void clear() throws com.olf.openjvs.OException
```

This method will clear out all the fields inside the MTSRecon object. MINIMUM_SYSTEM_VERSION: V16

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances if invalid MTSRecon object is passed.

**AvsFunction:** MtsReconClear

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); // Clear out the properties mRecon.clear(); // Retrieve to verify the values are cleared if((mRecon.getAmrDefinitionId() != AMR_DEF_ID) && (mRecon.getAmrActivityReferenceId() != AMR_ACTIVITY_ID)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setAmrDefinitionId`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setAmrDefinitionId(int amrDefinitionId) throws com.olf.openjvs.OException
```

This method will set the Auto Match Definition Id inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrDefinitionId - A valid Auto Match Definition Id > 0.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Auto Match Definition Id is passed

**AvsFunction:** MtsReconSetAmrDefinitionId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrDefinitionId() == AMR_DEF_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getAmrDefinitionId`

```java
public int getAmrDefinitionId() throws com.olf.openjvs.OException
```

This method will return the Auto Match Definition Id from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Auto Match Definition Id

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetAmrDefinitionId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrDefinitionId() == AMR_DEF_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setAmrProcessRunId`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setAmrProcessRunId(int amrProcessRunId) throws com.olf.openjvs.OException
```

This method will set the Auto Match Process Run Id inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrProcessRunId - A valid Auto Match Process Run Id > 0.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Auto Match Process Run id is passed

**AvsFunction:** MtsReconSetAmrProcessRunId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_RUN_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrProcessRunId(AMR_RUN_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrProcessRunId() == AMR_RUN_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getAmrProcessRunId`

```java
public int getAmrProcessRunId() throws com.olf.openjvs.OException
```

This method will return the Auto Match Process Run Id from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Auto Match Process Run Id

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetAmrProcessRunId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_RUN_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrProcessRunId(AMR_RUN_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrProcessRunId() == AMR_RUN_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setAmrActivityReferenceId`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setAmrActivityReferenceId(long amrActivityReferenceId) throws com.olf.openjvs.OException
```

This method will set the Auto Match Activity Reference Id inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrActivityReferenceId - A valid Auto Match Activity Reference Id > 0.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Auto Match Activity Reference Id is passed

**AvsFunction:** MtsReconSetAmrActivityReferenceId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrActivityReferenceId() == AMR_ACTIVITY_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getAmrActivityReferenceId`

```java
public long getAmrActivityReferenceId() throws com.olf.openjvs.OException
```

This method will return the Auto Match Activity Reference Id from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Auto Match Activity Reference Id

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetAmrActivityReferenceId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrActivityReferenceId() == AMR_ACTIVITY_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setAmrActionName`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setAmrActionName(java.lang.String amrActionName) throws com.olf.openjvs.OException
```

This method will set the Auto Match Action Name inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrActionName - A valid non-empty Auto Match Action Name.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Auto Match Action Name is passed

**AvsFunction:** MtsReconSetAmrActionName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; String AMR_ACTION_NAME = "Test Action"; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActionName(AMR_ACTION_NAME); // Retrieve to verify the values are good if((mRecon.getAmrActionName()).equals(AMR_ACTION_NAME)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getAmrActionName`

```java
public java.lang.String getAmrActionName() throws com.olf.openjvs.OException
```

This method will return the Auto Match Action Name from MTS Recon object. The Caller is responsible to free up the String memory as the function returns a copy of the name MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Auto Match Action Name

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetAmrActionName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; String AMR_ACTION_NAME = "Test Action"; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActionName(AMR_ACTION_NAME); // Retrieve to verify the values are good if((mRecon.getAmrActionName()).equals(AMR_ACTION_NAME)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setDealTrackingNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDealTrackingNumber(int dealTrackingNumber) throws com.olf.openjvs.OException
```

This method will set the Deal Tracking Number inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- dealTrackingNumber - A valid Deal Tracking Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Deal Tracking Number is passed

**AvsFunction:** MtsReconSetDealTrackingNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getDealTrackingNumber() == DEAL_TRACKING_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getDealTrackingNumber`

```java
public int getDealTrackingNumber() throws com.olf.openjvs.OException
```

This method will return the Deal Tracking Number from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Deal Tracking Number

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetDealTrackingNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getDealTrackingNumber() == DEAL_TRACKING_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setTransactionNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setTransactionNumber(int transactionNumber) throws com.olf.openjvs.OException
```

This method will set the Transaction Number inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- transactionNumber - A valid Transaction Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Transaction Number is passed

**AvsFunction:** MtsReconSetTransactionNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getTransactionNumber() == TRANSACTION_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getTransactionNumber`

```java
public int getTransactionNumber() throws com.olf.openjvs.OException
```

This method will return the Transaction Number from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Transaction Number

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetTransactionNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getTransactionNumber() == TRANSACTION_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setEventTrackingNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setEventTrackingNumber(long eventTrackingNumber) throws com.olf.openjvs.OException
```

This method will set the Event Tracking Number inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- eventTrackingNumber - A valid Event Tracking Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Event Tracking Number is passed

**AvsFunction:** MtsReconSetEventTrackingNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventTrackingNumber() == EVENT_TRACKING_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getEventTrackingNumber`

```java
public long getEventTrackingNumber() throws com.olf.openjvs.OException
```

This method will return the Event Tracking Number from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Event Tracking Number

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetEventTrackingNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventTrackingNumber() == EVENT_TRACKING_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setEventNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setEventNumber(long eventNumber) throws com.olf.openjvs.OException
```

This method will set the Event Number inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- eventNumber - A valid Event Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Event Number is passed

**AvsFunction:** MtsReconSetEventNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventNumber() == EVENT_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getEventNumber`

```java
public long getEventNumber() throws com.olf.openjvs.OException
```

This method will return the Event Number from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Event Number

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetEventNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventNumber() == EVENT_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setDocumentNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentNumber(int documentNumber) throws com.olf.openjvs.OException
```

This method will set the Document Number inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- documentNumber - A valid Document Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Document Number is passed

**AvsFunction:** MtsReconSetDocumentNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DCOUMENT_NUMBER = 99999; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDocumentNumber(DCOUMENT_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getDocumentNumber() == DCOUMENT_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getDocumentNumber`

```java
public int getDocumentNumber() throws com.olf.openjvs.OException
```

This method will return the Document Number from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Document Number

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetDocumentNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DCOUMENT_NUMBER = 99999; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDocumentNumber(DCOUMENT_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getDocumentNumber() == DCOUMENT_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setDocumentVersion`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentVersion(int documentVersion) throws com.olf.openjvs.OException
```

This method will set the Document Version inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- documentVersion - A valid Document Version.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Document Version is passed

**AvsFunction:** MtsReconSetDocumentVersion

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DCOUMENT_NUMBER = 99999; int DCOUMENT_VERSION = 2; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDocumentNumber(DCOUMENT_NUMBER); mRecon.setDocumentVersion(DCOUMENT_VERSION); // Retrieve to verify the values are cleared if(mRecon.getDocumentVersion() == DCOUMENT_VERSION) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getDocumentVersion`

```java
public int getDocumentVersion() throws com.olf.openjvs.OException
```

This method will return the Document Version from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Document Version

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetDocumentVersion

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DCOUMENT_NUMBER = 99999; int DCOUMENT_VERSION = 2; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDocumentNumber(DCOUMENT_NUMBER); mRecon.setDocumentVersion(DCOUMENT_VERSION); // Retrieve to verify the values are cleared if(mRecon.getDocumentVersion() == DCOUMENT_VERSION) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setTransactionStatus`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setTransactionStatus(int transactionStatus) throws com.olf.openjvs.OException
```

This method will set the Transaction Status inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- transactionStatus - A valid Transaction Status.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Transaction Status is passed

**AvsFunction:** MtsReconSetTransactionStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); mRecon.setTransactionStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW.jvsValue()); // Retrieve to verify the values are cleared if(mRecon.getTransactionStatus() == TRAN_STATUS_ENUM.TRAN_STATUS_NEW.jvsValue()) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getTransactionStatus`

```java
public int getTransactionStatus() throws com.olf.openjvs.OException
```

This method will return the Transaction Status from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Transaction Status

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetTransactionStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); mRecon.setTransactionStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW.jvsValue()); // Retrieve to verify the values are cleared if(mRecon.getTransactionStatus() == TRAN_STATUS_ENUM.TRAN_STATUS_NEW.jvsValue()) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setReconStatus`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setReconStatus( MTS_RECON_STATUS_ENUM reconStatus) throws com.olf.openjvs.OException
```

This method will set the Recon Status inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- reconStatus - A valid Recon Status.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Recon Status is passed

**AvsFunction:** MtsReconSetReconStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Recon Status mRecon.setReconStatus(MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getReconStatus() == MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getReconStatus`

```java
public MTS_RECON_STATUS_ENUM getReconStatus() throws com.olf.openjvs.OException
```

This method will return the Recon Status from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Recon Status

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetReconStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Recon Status mRecon.setReconStatus(MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getReconStatus() == MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getReconDate`

```java
public int getReconDate() throws com.olf.openjvs.OException
```

This method will return the Recon Date from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Recon Date in Julian Date format

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetReconDate

### `setMatchStatus`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setMatchStatus( AMR_MATCH_STATUS matchStatus) throws com.olf.openjvs.OException
```

This method will set the Match Status inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- matchStatus - A valid Match Status.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Match Status is passed

**AvsFunction:** MtsReconSetMatchStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Match Status mRecon.setMatchStatus(AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getMatchStatus() == AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getMatchStatus`

```java
public AMR_MATCH_STATUS getMatchStatus() throws com.olf.openjvs.OException
```

This method will return the Match Status from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Match Status

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetMatchStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Recon Status mRecon.setMatchStatus(AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getMatchStatus() == AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getMatchDate`

```java
public int getMatchDate() throws com.olf.openjvs.OException
```

This method will return the Match Date from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Match Date in Julian Date format

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetMatchDate

### `saveEventRecon`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE saveEventRecon() throws com.olf.openjvs.OException
```

This method will save (if its a new) or update (if already exists) the MTS recon object values inside the MTS Event Reconciliation table. MINIMUM_SYSTEM_VERSION: V16

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconSaveEventRecon

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class mtsReconSaveEventReconSample implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 20001; int EVENT_TRACKING_NUMBER = 23639; String AMR_ACTION_NAME = "WRITE OFF"; MTS_RECON_STATUS_ENUM reconStatus = MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE; AMR_MATCH_STATUS matchStatus = AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE; // Create New MTSRecon mRecon = MTSRecon.createNew(); // Retrieve event record from DB mRecon.retrieveEventActionRecon(AMR_DEF_ID, AMR_ACTION_NAME, EVENT_TRACKING_NUMBER); // Verify a valid record is returned if (mRecon.getReconId() > 0) { // Display some of the values from the returned MTSRecon object OConsole.oprint("getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId() + "\n"); OConsole.oprint("getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()+ "\n"); OConsole.oprint("getAmrActionName returned value " + mRecon.getAmrActionName() + "\n"); OConsole.oprint("getReconStatus returned value " + mRecon.getReconStatus()+ "\n"); OConsole.oprint("getMatchStatus returned value " + mRecon.getMatchStatus()+ "\n"); // Change Status Properties mRecon.setReconStatus(reconStatus); mRecon.setMatchStatus(matchStatus); // Save the Event Recon Record OConsole.oprint("Saving changes.\n"); mRecon.saveEventRecon(); } // Clear the MTSRecon object mRecon.clear(); // Retrieve event record from DB mRecon.retrieveEventActionRecon(AMR_DEF_ID, AMR_ACTION_NAME, EVENT_TRACKING_NUMBER); // Verify a valid record is returned if (mRecon.getReconId() > 0) { // Display some of the values from the returned MTSRecon object OConsole.oprint("getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId() + "\n"); OConsole.oprint("getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()+ "\n"); OConsole.oprint("getAmrActionName returned value " + mRecon.getAmrActionName() + "\n"); OConsole.oprint("getReconStatus returned value " + mRecon.getReconStatus()+ "\n"); OConsole.oprint("getMatchStatus returned value " + mRecon.getMatchStatus()+ "\n"); // Verify fields were set appropriately when saved if(mRecon.getAmrDefinitionId() != AMR_DEF_ID) OConsole.oprint("Failed: getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId()); if(!mRecon.getAmrActionName().equals(AMR_ACTION_NAME)) OConsole.oprint("Failed: getAmrActionName() returned value " + mRecon.getAmrActionName()); if(mRecon.getEventTrackingNumber()!= EVENT_TRACKING_NUMBER) OConsole.oprint("Failed: getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()); if(mRecon.getReconStatus() != reconStatus) OConsole.oprint("Failed: getReconStatus returned value " + mRecon.getReconStatus()); if(mRecon.getMatchStatus() != matchStatus) OConsole.oprint("Failed: getMatchStatus returned value " + mRecon.getMatchStatus()); } // Clean Up MTSRecon.destroy(mRecon); } }

### `saveDocumentRecon`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE saveDocumentRecon() throws com.olf.openjvs.OException
```

This method will save (if its a new) or update (if already exists) the MTS recon object values inside the MTS Document Reconciliation table. MINIMUM_SYSTEM_VERSION: V16

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconSaveDocumentRecon

### `saveDealRecon`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE saveDealRecon() throws com.olf.openjvs.OException
```

This method will save (if its a new) or update (if already exists) the MTS recon object values inside the MTS Deal Reconciliation table. MINIMUM_SYSTEM_VERSION: V16

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconSaveDealRecon

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class mtsReconTestScript implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; String AMR_ACTION_NAME = "TestAction"; int AMR_PROCESS_RUN_ID = 10002; int DEAL_TRACKING_NUMBER = 200001; int TRAN_NUMBER = 400001; MTS_RECON_STATUS_ENUM reconStatus = MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_MATCHED; AMR_MATCH_STATUS matchStatus = AMR_MATCH_STATUS.AMR_MATCH_STATUS_MANUALLY_MATCHED; // Create New MTSRecon mRecon = MTSRecon.createNew(); // Set Properties mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); mRecon.setAmrActionName(AMR_ACTION_NAME); mRecon.setAmrProcessRunId(AMR_PROCESS_RUN_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRAN_NUMBER); mRecon.setReconStatus(reconStatus); mRecon.setMatchStatus(matchStatus); // Save the Deal Recon Record mRecon.saveDealRecon(); // Clear out mRecon.clear(); // Retrieve it from DB mRecon.retrieveDealRecon(AMR_DEF_ID, DEAL_TRACKING_NUMBER); // Verify Everything got set appropriately if(mRecon.getAmrDefinitionId() != AMR_DEF_ID) OConsole.oprint("Failed: getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId()); if(mRecon.getAmrActivityReferenceId() != AMR_ACTIVITY_ID) OConsole.oprint("Failed: getAmrActivityReferenceId returned value " + mRecon.getAmrActivityReferenceId()); if(!(mRecon.getAmrActionName().equals(AMR_ACTION_NAME))) OConsole.oprint("Failed: getAmrActionName returned value " + mRecon.getAmrActionName()); if(mRecon.getAmrProcessRunId()!= AMR_PROCESS_RUN_ID) OConsole.oprint("Failed: getAmrProcessRunId returned value " + mRecon.getAmrProcessRunId()); if(mRecon.getDealTrackingNumber()!= DEAL_TRACKING_NUMBER) OConsole.oprint("Failed: getDealTrackingNumber() returned value " + mRecon.getDealTrackingNumber()); if(mRecon.getTransactionNumber()!= TRAN_NUMBER) OConsole.oprint("Failed: getTransactionNumber returned value " + mRecon.getTransactionNumber()); if(mRecon.getReconStatus() != reconStatus) OConsole.oprint("Failed: getReconStatus returned value " + mRecon.getReconStatus()); if(mRecon.getMatchStatus() != matchStatus) OConsole.oprint("Failed: getMatchStatus returned value " + mRecon.getMatchStatus()); // Delete the entry MTSRecon.deleteDealReconByDealNumber(DEAL_TRACKING_NUMBER); // Clean Up MTSRecon.destroy(mRecon); } }

### `saveDealRecord`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE saveDealRecord() throws com.olf.openjvs.OException
```

This method will save (if its a new) or update (if already exists) the MTS recon object values inside the MTS Deal Creation table. MINIMUM_SYSTEM_VERSION: V16

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconSaveDealRecord

### `retrieveEventRecon`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE retrieveEventRecon(int amrDefinitionId, long eventTrackingNumber) throws com.olf.openjvs.OException
```

This method will update the fields of MTS Recon object with latest values from MTS Event Reconciliation Table. A user can then invoke multiple <get> functions to retrieve different field values MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrDefinitionId - A valid Auto Match Definition Id.
- eventTrackingNumber - A valid Event Tracking Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure. If success, the MTS Recon object properties will be updated with the latest values

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconRetrieveEventRecon

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class mtsReconRetrieveEventReconSample implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 20001; int EVENT_TRACKING_NUMBER = 23639; // Create New MTSRecon mRecon = MTSRecon.createNew(); // Retrieve event record from DB mRecon.retrieveEventRecon(AMR_DEF_ID, EVENT_TRACKING_NUMBER); // Verify a valid record is returned if (mRecon.getReconId() > 0) { // Display some of the values from the returned MTSRecon object OConsole.oprint("getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId() + "\n"); OConsole.oprint("getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()+ "\n"); OConsole.oprint("getAmrActionName returned value " + mRecon.getAmrActionName() + "\n"); OConsole.oprint("getReconStatus returned value " + mRecon.getReconStatus()+ "\n"); OConsole.oprint("getMatchStatus returned value " + mRecon.getMatchStatus()+ "\n"); } // Clean Up MTSRecon.destroy(mRecon); } }

### `retrieveEventActionRecon`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE retrieveEventActionRecon(int amrDefinitionId, java.lang.String amrActionName, long eventTrackingNumber) throws com.olf.openjvs.OException
```

This method will update the fields of a MTS Recon object with latest values from MTS Event Reconciliation Table that match the Event Tracking Number, Definition ID and Action Name arguments. A user can then invoke multiple <get> functions to retrieve different field values MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- amrDefinitionId - A valid Auto Match Definition Id.
- amrActionName - A valid Auto Match Action Name
- eventTrackingNumber - A valid Event Tracking Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure. If success, the MTS Recon object properties will be updated with the latest values

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconRetrieveEventActionRecon

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class mtsReconRetrieveEventActionReconSample implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 20001; int EVENT_TRACKING_NUMBER = 23639; String AMR_ACTION_NAME = "WRITE OFF"; // Create New MTSRecon mRecon = MTSRecon.createNew(); // Retrieve event record from DB mRecon.retrieveEventActionRecon(AMR_DEF_ID, AMR_ACTION_NAME, EVENT_TRACKING_NUMBER); // Verify a valid record is returned if (mRecon.getReconId() > 0) { // Display some of the values from the returned MTSRecon object OConsole.oprint("getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId() + "\n"); OConsole.oprint("getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()+ "\n"); OConsole.oprint("getAmrActionName returned value " + mRecon.getAmrActionName() + "\n"); OConsole.oprint("getReconStatus returned value " + mRecon.getReconStatus()+ "\n"); OConsole.oprint("getMatchStatus returned value " + mRecon.getMatchStatus()+ "\n"); } // Clean Up MTSRecon.destroy(mRecon); } }

### `retrieveDocumentRecon`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE retrieveDocumentRecon(int amrDefinitionId, int documentNumber) throws com.olf.openjvs.OException
```

This method will update the fields of MTS Recon object with latest values from MTS Document Reconciliation Table. A user can then invoke multiple <get> functions to retrieve different field values MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrDefinitionId - A valid Auto Match Definition Id. documentNumber A valid Document Number.
- documentNumber -

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure. If success, the MTS Recon object properties will be updated with the latest values

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconRetrieveDocumentRecon

### `retrieveDealRecon`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE retrieveDealRecon(int amrDefinitionId, int dealTrackingNumber) throws com.olf.openjvs.OException
```

This method will update the fields of MTS Recon object with latest values from MTS Deal Reconciliation Table. A user can then invoke multiple <get> functions to retrieve different field values MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrDefinitionId - A valid Auto Match Definition Id. dealTrackingNumber A valid Deal Tracking Number.
- dealTrackingNumber -

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure. If success, the MTS Recon object properties will be updated with the latest values

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconRetrieveDealRecon

### `retrieveDealRecord`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE retrieveDealRecord(int amrDefinitionId, int dealTrackingNumber) throws com.olf.openjvs.OException
```

This method will update the fields of MTS Recon object with latest values from MTS Deal Creation Table. A user can then invoke multiple <get> functions to retrieve different field values MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrDefinitionId - A valid Auto Match Definition Id. dealTrackingNumber A valid Deal Tracking Number.
- dealTrackingNumber -

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure. If success, the MTS Recon object properties will be updated with the latest values

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconRetrieveDealRecord

### `setAmrActivityId`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setAmrActivityId(long amrActivityId) throws com.olf.openjvs.OException
```

This method will set the Activity Id inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- amrActivityId - A valid Activity Id.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Activity ID is passed

**AvsFunction:** MtsReconSetAmrActivityId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventNumber() == EVENT_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getAmrActivityId`

```java
public long getAmrActivityId() throws com.olf.openjvs.OException
```

This method will return the Activity Id from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Activity Id

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetAmrActivityId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventTrackingNumber() == EVENT_TRACKING_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setRecordId`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setRecordId(long recordId) throws com.olf.openjvs.OException
```

This method will set the Record Id inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- recordId - A valid Record Id.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Record ID is passed

**AvsFunction:** MtsReconSetRecordId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventNumber() == EVENT_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getRecordId`

```java
public long getRecordId() throws com.olf.openjvs.OException
```

This method will return the Record Id from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Record Id

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetRecordId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventTrackingNumber() == EVENT_TRACKING_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setReferenceText`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setReferenceText(java.lang.String referenceText) throws com.olf.openjvs.OException
```

This method will set the reference text inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- referenceText - The reference text string or blank string.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconSetReferenceText

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; String AMR_ACTION_NAME = "Test Action"; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActionName(AMR_ACTION_NAME); // Retrieve to verify the values are good if((mRecon.getAmrActionName()).equals(AMR_ACTION_NAME)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getReferenceText`

```java
public java.lang.String getReferenceText() throws com.olf.openjvs.OException
```

This method will return the Reference Text string from the MTS Recon object. The Caller is responsible to free up the String memory as the function returns a copy of the name MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Reference Text string

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetReferenceText

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; String AMR_ACTION_NAME = "Test Action"; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActionName(AMR_ACTION_NAME); // Retrieve to verify the values are good if((mRecon.getAmrActionName()).equals(AMR_ACTION_NAME)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setMtsMessageType`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setMtsMessageType( MTS_MSG_TYPE_ENUM mtsMsgType) throws com.olf.openjvs.OException
```

This method will set the message type inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- mtsMsgType - A valid MTS message type.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid message type is passed

**AvsFunction:** MtsReconSetMtsMessageType

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Recon Status mRecon.setReconStatus(MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getReconStatus() == MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getMtsMessageType`

```java
public MTS_MSG_TYPE_ENUM getMtsMessageType() throws com.olf.openjvs.OException
```

This method will return the message type from MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid message type

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetMtsMessageType

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Recon Status mRecon.setReconStatus(MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getReconStatus() == MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getReconCategoryId`

```java
public MTS_RECON_CATEGORY_ENUM getReconCategoryId() throws com.olf.openjvs.OException
```

This method will return the Recon Category ID from the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid Recon Category Id

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetReconCategoryId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int RECON_CATEGORY_ID = 12345; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setReconCategoryId(RECON_CATEGORY_ID); // Retrieve to verify the values are cleared if(mRecon.getReconCategoryId() == RECON_CATEGORY_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `setReconCategoryId`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setReconCategoryId( MTS_RECON_CATEGORY_ENUM mtsReconCategoryId) throws com.olf.openjvs.OException
```

This method will set the Recon Category Id inside the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- mtsReconCategoryId - A valid Recon Category Id > 0.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed If invalid Category ID is passed

**AvsFunction:** MtsReconSetReconCategoryId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int RECON_CATEGORY_ID = 12345; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setReconCategoryId(RECON_CATEGORY_ID); // Retrieve to verify the values are cleared if(mRecon.getReconCategoryId() == RECON_CATEGORY_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `getReconId`

```java
public long getReconId() throws com.olf.openjvs.OException
```

This method will return the MTS Recon ID from the MTS Recon object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid MTS Recon Id

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetReconId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int RECON_CATEGORY_ID = 12345; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setReconCategoryId(RECON_CATEGORY_ID); // Retrieve to verify the values are cleared if(mRecon.getReconId() > 0) OConsole.oprint("have a valid MTS Recon ID"); else OConsole.oprint("MTS Recon ID not set"); // Clean Up MTSRecon.destroy(mRecon); } }

### `createNew`

```java
public static MTSRecon createNew() throws com.olf.openjvs.OException
```

This method will return a MTSRecon object sutiable for the updating differnt recon statuses. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid MTSRecon object or NULL

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Internal Error (storage allocation).

**AvsFunction:** MtsReconCreateNew

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); // Clear out the properties mRecon.clear(); // Retrieve to verify the values are cleared if((mRecon.getAmrDefinitionId() != AMR_DEF_ID) && (mRecon.getAmrActivityReferenceId() != AMR_ACTIVITY_ID)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `destroy`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE destroy( MTSRecon mtsReconPtr_jvsgiveupownership)
```

This method will clear out all the fields inside the MTSRecon object and destroys it. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- mtsReconPtr_jvsgiveupownership -

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances if invalid MTSRecon object is passed. Internal Error (storage allocation).

**AvsFunction:** MtsReconDestroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); // Clear out the properties mRecon.clear(); // Retrieve to verify the values are cleared if((mRecon.getAmrDefinitionId() != AMR_DEF_ID) && (mRecon.getAmrActivityReferenceId() != AMR_ACTIVITY_ID)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `updateDealRecordTranStatus`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateDealRecordTranStatus(int dealTrackingNumber, int tranStatus) throws com.olf.openjvs.OException
```

This method will update the transaction status for the specific deal tracking number record inside MTS Deal creation table MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- dealTrackingNumber - A valid Deal Tracking Number. tranStatus A valid Transaction Status Id.
- tranStatus -

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconUpdateDealRecordTranStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; // Update Tran status MTSRecon.updateDealRecordTranStatus(DEAL_TRACKING_NUMBER, TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.jvsValue()); // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.retrieveDealRecord(AMR_DEF_ID, DEAL_TRACKING_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getTransactionStatus() == TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.jvsValue()) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `deleteDealRecordByDealNumber`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE deleteDealRecordByDealNumber(int dealTrackingNumber) throws com.olf.openjvs.OException
```

This method will delete the record from MTS Deal Creation table for specific deal tracking number MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- dealTrackingNumber - A valid Deal Tracking Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconDeleteDealRecordByDealNumber

### `deleteDealReconByDealNumber`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE deleteDealReconByDealNumber(int dealTrackingNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteDocumentRecondByDocumentNumber`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE deleteDocumentRecondByDocumentNumber(int documentNumber) throws com.olf.openjvs.OException
```

This method will delete the record from MTS Document Reconciliation table for specific document number MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- documentNumber - A valid Document Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconDeleteDocumentReconByDocumentNumber

### `deleteEventReconByEventTrackingNumber`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE deleteEventReconByEventTrackingNumber(long eventTrackingNumber) throws com.olf.openjvs.OException
```

This method will delete the record from MTS Event Reconciliation table for specific event tracking number MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- eventTrackingNumber - A valid Event Tracking Number.

**Returns:** If success return OLF_RETURN_SUCCEED , else error code (-ve) on failure.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconDeleteEventReconByEventTrackingNumber

### `getDealTrackingNumForMsgTypeRecordId`

```java
public static int getDealTrackingNumForMsgTypeRecordId( MTS_MSG_TYPE_ENUM mtsMsgType, long recordId) throws com.olf.openjvs.OException
```

This method will return the deal tracking number for a specified message type and record id if its exists else returns negative value. MINIMUM_SYSTEM_VERSION: V16

**Returns:** A valid deal tracking number if it exists else <= 0

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid MTSRecon object is passed

**AvsFunction:** MtsReconGetDealTrackingNumForMsgTypeRecordId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); mRecon.setTransactionStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW.jvsValue()); // Retrieve to verify the values are cleared if(mRecon.getTransactionStatus() == TRAN_STATUS_ENUM.TRAN_STATUS_NEW.jvsValue()) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

### `isDealCreatedByAutoMatch`

```java
public static int isDealCreatedByAutoMatch(int dealTrackingNumber) throws com.olf.openjvs.OException
```

This method will indicate whether a given deal was created by AutoMatch or not MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- dealTrackingNumber - A valid Deal Tracking Number.

**Returns:** If success return 1 else 0.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances If invalid deal tracking number is passed

**AvsFunction:** MtsReconIsDealCreatedByAutoMatch

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); // Determine whether deal was created by AutoMatch if (mRecon.isDealCreatedByAutoMatch(DEAL_TRACKING_NUMBER)) OConsole.oprint("Deal was created by Auto Match"); else OConsole.oprint("Deal was not created by Auto Match"); //Set Recon Status mRecon.setReconStatus(MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getReconStatus() == MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); // Clear out the properties mRecon.clear(); // Retrieve to verify the values are cleared if((mRecon.getAmrDefinitionId() != AMR_DEF_ID) && (mRecon.getAmrActivityReferenceId() != AMR_ACTIVITY_ID)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrDefinitionId() == AMR_DEF_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_RUN_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrProcessRunId(AMR_RUN_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrProcessRunId() == AMR_RUN_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); // Retrieve to verify the values are cleared if(mRecon.getAmrActivityReferenceId() == AMR_ACTIVITY_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; String AMR_ACTION_NAME = "Test Action"; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActionName(AMR_ACTION_NAME); // Retrieve to verify the values are good if((mRecon.getAmrActionName()).equals(AMR_ACTION_NAME)) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getDealTrackingNumber() == DEAL_TRACKING_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getTransactionNumber() == TRANSACTION_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventTrackingNumber() == EVENT_TRACKING_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { long EVENT_TRACKING_NUMBER = 88888; long EVENT_NUMBER = 88889; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setEventNumber(EVENT_NUMBER); mRecon.setEventTrackingNumber(EVENT_TRACKING_NUMBER); // Retrieve to verify the values are good if(mRecon.getEventNumber() == EVENT_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DCOUMENT_NUMBER = 99999; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDocumentNumber(DCOUMENT_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getDocumentNumber() == DCOUMENT_NUMBER) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DCOUMENT_NUMBER = 99999; int DCOUMENT_VERSION = 2; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDocumentNumber(DCOUMENT_NUMBER); mRecon.setDocumentVersion(DCOUMENT_VERSION); // Retrieve to verify the values are cleared if(mRecon.getDocumentVersion() == DCOUMENT_VERSION) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); mRecon.setTransactionStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW.jvsValue()); // Retrieve to verify the values are cleared if(mRecon.getTransactionStatus() == TRAN_STATUS_ENUM.TRAN_STATUS_NEW.jvsValue()) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Recon Status mRecon.setReconStatus(MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getReconStatus() == MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Match Status mRecon.setMatchStatus(AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getMatchStatus() == AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); //Set Recon Status mRecon.setMatchStatus(AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getMatchStatus() == AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class mtsReconSaveEventReconSample implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 20001; int EVENT_TRACKING_NUMBER = 23639; String AMR_ACTION_NAME = "WRITE OFF"; MTS_RECON_STATUS_ENUM reconStatus = MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE; AMR_MATCH_STATUS matchStatus = AMR_MATCH_STATUS.AMR_MATCH_STATUS_DUPLICATE; // Create New MTSRecon mRecon = MTSRecon.createNew(); // Retrieve event record from DB mRecon.retrieveEventActionRecon(AMR_DEF_ID, AMR_ACTION_NAME, EVENT_TRACKING_NUMBER); // Verify a valid record is returned if (mRecon.getReconId() > 0) { // Display some of the values from the returned MTSRecon object OConsole.oprint("getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId() + "\n"); OConsole.oprint("getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()+ "\n"); OConsole.oprint("getAmrActionName returned value " + mRecon.getAmrActionName() + "\n"); OConsole.oprint("getReconStatus returned value " + mRecon.getReconStatus()+ "\n"); OConsole.oprint("getMatchStatus returned value " + mRecon.getMatchStatus()+ "\n"); // Change Status Properties mRecon.setReconStatus(reconStatus); mRecon.setMatchStatus(matchStatus); // Save the Event Recon Record OConsole.oprint("Saving changes.\n"); mRecon.saveEventRecon(); } // Clear the MTSRecon object mRecon.clear(); // Retrieve event record from DB mRecon.retrieveEventActionRecon(AMR_DEF_ID, AMR_ACTION_NAME, EVENT_TRACKING_NUMBER); // Verify a valid record is returned if (mRecon.getReconId() > 0) { // Display some of the values from the returned MTSRecon object OConsole.oprint("getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId() + "\n"); OConsole.oprint("getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()+ "\n"); OConsole.oprint("getAmrActionName returned value " + mRecon.getAmrActionName() + "\n"); OConsole.oprint("getReconStatus returned value " + mRecon.getReconStatus()+ "\n"); OConsole.oprint("getMatchStatus returned value " + mRecon.getMatchStatus()+ "\n"); // Verify fields were set appropriately when saved if(mRecon.getAmrDefinitionId() != AMR_DEF_ID) OConsole.oprint("Failed: getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId()); if(!mRecon.getAmrActionName().equals(AMR_ACTION_NAME)) OConsole.oprint("Failed: getAmrActionName() returned value " + mRecon.getAmrActionName()); if(mRecon.getEventTrackingNumber()!= EVENT_TRACKING_NUMBER) OConsole.oprint("Failed: getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()); if(mRecon.getReconStatus() != reconStatus) OConsole.oprint("Failed: getReconStatus returned value " + mRecon.getReconStatus()); if(mRecon.getMatchStatus() != matchStatus) OConsole.oprint("Failed: getMatchStatus returned value " + mRecon.getMatchStatus()); } // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class mtsReconTestScript implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int AMR_ACTIVITY_ID = 10001; String AMR_ACTION_NAME = "TestAction"; int AMR_PROCESS_RUN_ID = 10002; int DEAL_TRACKING_NUMBER = 200001; int TRAN_NUMBER = 400001; MTS_RECON_STATUS_ENUM reconStatus = MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_MATCHED; AMR_MATCH_STATUS matchStatus = AMR_MATCH_STATUS.AMR_MATCH_STATUS_MANUALLY_MATCHED; // Create New MTSRecon mRecon = MTSRecon.createNew(); // Set Properties mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setAmrActivityReferenceId(AMR_ACTIVITY_ID); mRecon.setAmrActionName(AMR_ACTION_NAME); mRecon.setAmrProcessRunId(AMR_PROCESS_RUN_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRAN_NUMBER); mRecon.setReconStatus(reconStatus); mRecon.setMatchStatus(matchStatus); // Save the Deal Recon Record mRecon.saveDealRecon(); // Clear out mRecon.clear(); // Retrieve it from DB mRecon.retrieveDealRecon(AMR_DEF_ID, DEAL_TRACKING_NUMBER); // Verify Everything got set appropriately if(mRecon.getAmrDefinitionId() != AMR_DEF_ID) OConsole.oprint("Failed: getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId()); if(mRecon.getAmrActivityReferenceId() != AMR_ACTIVITY_ID) OConsole.oprint("Failed: getAmrActivityReferenceId returned value " + mRecon.getAmrActivityReferenceId()); if(!(mRecon.getAmrActionName().equals(AMR_ACTION_NAME))) OConsole.oprint("Failed: getAmrActionName returned value " + mRecon.getAmrActionName()); if(mRecon.getAmrProcessRunId()!= AMR_PROCESS_RUN_ID) OConsole.oprint("Failed: getAmrProcessRunId returned value " + mRecon.getAmrProcessRunId()); if(mRecon.getDealTrackingNumber()!= DEAL_TRACKING_NUMBER) OConsole.oprint("Failed: getDealTrackingNumber() returned value " + mRecon.getDealTrackingNumber()); if(mRecon.getTransactionNumber()!= TRAN_NUMBER) OConsole.oprint("Failed: getTransactionNumber returned value " + mRecon.getTransactionNumber()); if(mRecon.getReconStatus() != reconStatus) OConsole.oprint("Failed: getReconStatus returned value " + mRecon.getReconStatus()); if(mRecon.getMatchStatus() != matchStatus) OConsole.oprint("Failed: getMatchStatus returned value " + mRecon.getMatchStatus()); // Delete the entry MTSRecon.deleteDealReconByDealNumber(DEAL_TRACKING_NUMBER); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class mtsReconRetrieveEventReconSample implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 20001; int EVENT_TRACKING_NUMBER = 23639; // Create New MTSRecon mRecon = MTSRecon.createNew(); // Retrieve event record from DB mRecon.retrieveEventRecon(AMR_DEF_ID, EVENT_TRACKING_NUMBER); // Verify a valid record is returned if (mRecon.getReconId() > 0) { // Display some of the values from the returned MTSRecon object OConsole.oprint("getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId() + "\n"); OConsole.oprint("getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()+ "\n"); OConsole.oprint("getAmrActionName returned value " + mRecon.getAmrActionName() + "\n"); OConsole.oprint("getReconStatus returned value " + mRecon.getReconStatus()+ "\n"); OConsole.oprint("getMatchStatus returned value " + mRecon.getMatchStatus()+ "\n"); } // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class mtsReconRetrieveEventActionReconSample implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 20001; int EVENT_TRACKING_NUMBER = 23639; String AMR_ACTION_NAME = "WRITE OFF"; // Create New MTSRecon mRecon = MTSRecon.createNew(); // Retrieve event record from DB mRecon.retrieveEventActionRecon(AMR_DEF_ID, AMR_ACTION_NAME, EVENT_TRACKING_NUMBER); // Verify a valid record is returned if (mRecon.getReconId() > 0) { // Display some of the values from the returned MTSRecon object OConsole.oprint("getAmrDefinitonId returned value " + mRecon.getAmrDefinitionId() + "\n"); OConsole.oprint("getEventTrackingNumber() returned value " + mRecon.getEventTrackingNumber()+ "\n"); OConsole.oprint("getAmrActionName returned value " + mRecon.getAmrActionName() + "\n"); OConsole.oprint("getReconStatus returned value " + mRecon.getReconStatus()+ "\n"); OConsole.oprint("getMatchStatus returned value " + mRecon.getMatchStatus()+ "\n"); } // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int RECON_CATEGORY_ID = 12345; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setReconCategoryId(RECON_CATEGORY_ID); // Retrieve to verify the values are cleared if(mRecon.getReconCategoryId() == RECON_CATEGORY_ID) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int RECON_CATEGORY_ID = 12345; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); // Set some properties on the MTS Recon Object mRecon.setReconCategoryId(RECON_CATEGORY_ID); // Retrieve to verify the values are cleared if(mRecon.getReconId() > 0) OConsole.oprint("have a valid MTS Recon ID"); else OConsole.oprint("MTS Recon ID not set"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; // Update Tran status MTSRecon.updateDealRecordTranStatus(DEAL_TRACKING_NUMBER, TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.jvsValue()); // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.retrieveDealRecord(AMR_DEF_ID, DEAL_TRACKING_NUMBER); // Retrieve to verify the values are cleared if(mRecon.getTransactionStatus() == TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED.jvsValue()) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleTest implements IScript { public void execute(IContainerContext context) throws OException { int AMR_DEF_ID = 10000; int DEAL_TRACKING_NUMBER = 99999; int TRANSACTION_NUMBER = 99998; // Create a new MTS Recon Object MTSRecon mRecon = MTSRecon.createNew(); mRecon.setAmrDefinitionId(AMR_DEF_ID); mRecon.setDealTrackingNumber(DEAL_TRACKING_NUMBER); mRecon.setTransactionNumber(TRANSACTION_NUMBER); // Determine whether deal was created by AutoMatch if (mRecon.isDealCreatedByAutoMatch(DEAL_TRACKING_NUMBER)) OConsole.oprint("Deal was created by Auto Match"); else OConsole.oprint("Deal was not created by Auto Match"); //Set Recon Status mRecon.setReconStatus(MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE); // Retrieve to verify the values are cleared if(mRecon.getReconStatus() == MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_DUPLICATE) OConsole.oprint("Success"); else OConsole.oprint("Failed"); // Clean Up MTSRecon.destroy(mRecon); } }
```

## Provenance

Embedded pages: `MTSRecon.html`, `MTSRecon_1.html`
