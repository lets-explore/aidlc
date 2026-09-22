# Ane

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Ane extends java.lang.Object`

This class contains methods for handling ANE messages.

## Constructors

### `Ane`

```java
public Ane()
```

No description documented.

## Methods

### `getNextMessage`

```java
public static int getNextMessage( Table table, int message_type) throws OException
```

Retrieves the next "unprocessed" ANE update message of the specified type from the ane_log_queue database table and places it in the given next_msg_tbl. Typically, after the script has used the information retrieved by this function, the processNextMessage function is called to mark the message as "processed." See processNextMessage for details on marking an ANE update message as "processed." MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - A table to receive the next unprocessed ANE update message. If there are no unprocessed messages of the requested type, the table will be returned empty. If an unprocessed message of the requested type is found, the table will be populated with the message_type (COL_TYPE_ENUM.COL_INT), ane_log_id (COL_TYPE_ENUM.COL_INT), message_id (COL_TYPE_ENUM.COL_INT),row_creation (COL_DATETIME), and version_id (COL_TYPE_ENUM.COL_INT). The message_id and version_id (when applicable) represent the unique identifiers of the item for which the ANE log entry was made. For example, if the message_type is ABACUS_UPDATE_TYPE_ENUM.AU_TRANSACTION_INSERT, then the message_id will be the tran_num of the ab_tran record that was inserted or updated and version_id will be the version_number.
- message_type - The enumeration for the type of ANE update message you wish to get. See ane_update_type_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** ANE_GetNextMessage

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Table.tableNew(); int message_type = ABACUS_UPDATE_TYPE_ENUM.AU_TRANSACTION_INSERT.toInt(); while (true){ // Forever t.clearRows(); Ane.getNextMessage(t, message_type); // Get Next Unprocessed Message t.printTable(); // Do Some Processing Stuff Ane.processNextMessage(message_type); // Mark Message as Processed // This should be done once a day, it might affect performance if run too often Ane.pruneMessageQueue(message_type); // Delete Processed Messages } } }

### `processNextMessage`

```java
public static int processNextMessage(int message_type) throws OException
```

Marks the next "unprocessed" ANE update message of the specified type as "processed" by updating the last_process_id for that message_type in the ane_log_control database table. This function was designed to be used after successful processing of the ANE update message that is returned by the getNextMessage function. See getNextMessage for details on retrieving information about the next "unprocessed"ANE update message. See pruneMessageQueue for details on deleting "processed" messages from the ane_log_queue database table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- message_type - The enumeration for the type of ANE update message you wish to mark as processed. See ane_update_type_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** ANE_ProcessNextMessage

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Table.tableNew(); int message_type = ABACUS_UPDATE_TYPE_ENUM.AU_TRANSACTION_INSERT.toInt(); while (true){ // Forever t.clearRows(); Ane.getNextMessage(t, message_type); // Get Next Unprocessed Message t.printTable(); // Do Some Processing Stuff Ane.processNextMessage(message_type); // Mark Message as Processed // This should be done once a day, it might affect performance if run too often Ane.pruneMessageQueue(message_type); // Delete Processed Messages } } }

### `pruneMessageQueue`

```java
public static int pruneMessageQueue(int message_type) throws OException
```

Deletes all "processed" ANE update messages of the given type from the ane_log_queue database table. See processNextMessage for details on marking an ANE update message as "processed." MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- message_type - The enumeration for the type of ANE update messages you wish to delete from the ane_log_queue database table. See ane_update_type_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** ANE_PruneMessageQueue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Table.tableNew(); int message_type = ABACUS_UPDATE_TYPE_ENUM.AU_TRANSACTION_INSERT.toInt(); while (true){ // Forever t.clearRows(); Ane.getNextMessage(t, message_type); // Get Next Unprocessed Message t.printTable(); // Do Some Processing Stuff Ane.processNextMessage(message_type); // Mark Message as Processed // This should be done once a day, it might affect performance if run too often Ane.pruneMessageQueue(message_type); // Delete Processed Messages } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t = Table.tableNew(); int message_type = ABACUS_UPDATE_TYPE_ENUM.AU_TRANSACTION_INSERT.toInt(); while (true){ // Forever t.clearRows(); Ane.getNextMessage(t, message_type); // Get Next Unprocessed Message t.printTable(); // Do Some Processing Stuff Ane.processNextMessage(message_type); // Mark Message as Processed // This should be done once a day, it might affect performance if run too often Ane.pruneMessageQueue(message_type); // Delete Processed Messages } } }
```

## Provenance

Embedded pages: `Ane.html`
