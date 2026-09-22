# Broadcast

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Broadcast extends java.lang.Object`

This class provides functionality for broadcasting messages to users

## Constructors

### `Broadcast`

```java
public Broadcast()
```

No description documented.

## Methods

### `sendMessage`

```java
public static int sendMessage(java.lang.String msg, BROADCAST_PRIORITIES priority, BROADCAST_CATEGORIES person_channel, java.lang.String receiver) throws OException
```

This function sends a broadcast message to an authorized person or broadcast channel (configured through the Administration Manager). The function simulates the Broadcast utility of the Endur/Findur system. Broadcast messages are sent from client to client to users currently logged onto the system. Users may view messages sent specifically to them, or to any channel they are associated with. These messages are archived to the database, and any message the user sends is also sent to him/her. See broadcast_priority_enumerations. See broadcast_category_enumerations. When sending to a broadcast channel, the message will only be delivered if the user is a member of the Channel. This function simulates the Broadcast utility window of the Endur/Findur system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- msg - The message to be sent. Must be less than 256 characters.
- priority - A code to indicate the priority level of the message to be sent. See broadcast_priority_enumerations for valid choices. High priority messages alert the receiver through an auto pop-up broadcast viewer.
- person_channel - A flag to indicate whether the message is to be sent to a Person or a Broadcast Channel. See broadcast_category_enumerations for valid choices.
- receiver - The name of the Person or Broadcast Channel to receive the message.

**Throws**
- OException

**AvsFunction:** BROADCAST_SendMessage

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Send a High Priority Message to the Operations Channel // Assuming the Operations Channel has been configured in the Administration Manager String channel_name = "Operations"; Broadcast.sendMessage("Confirmation Needs to be sent for transaction number 24545", BROADCAST_PRIORITIES.HIGH_PRIORITY, BROADCAST_CATEGORIES.CHANNEL, channel_name); } }

### `sendMessageToList`

```java
public static int sendMessageToList(java.lang.String msg, BROADCAST_PRIORITIES priority, BROADCAST_CATEGORIES person_channel, Table receivers) throws OException
```

This function sends a broadcast message to a list of authorized people or a list of broadcast channels (configured through the Administration Manager). The function simulates the Broadcast utility of the Endur/Findur system. Broadcast messages are sent from client to client to users currently logged onto the system. Users may view messages sent specifically to them, or to any channel they are associated with. These messages are archived to the database, and any message the user sends is also sent to him/her. When sending to a broadcast channel, the message will only be delivered if the user is a member of the Channel. See broadcast_priority_enumerations. See broadcast_category_enumerations. This function simulates the Broadcast utility window of the Endur/Findur system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- msg - The message to be sent. Must be less than 256 chars.
- priority - A code to indicate the priority level of the message to be sent. See broadcast_priority_enumerations for valid choices. High priority messages alert the receiver through an auto pop-up broadcast viewer.
- person_channel - A flag to indicate whether the message is to be sent to a Person or a Broadcast Channel. See broadcast_category_enumerations for valid choices.
- receivers - A one column table containing a row for each Person or Broadcast Channel name. The table must contain one column of type COL_TYPE_ENUM.COL_STRING containing names of people (users) or channels depending on the person_channel parameter specified.

**Throws**
- OException

**AvsFunction:** BROADCAST_SendMessageToList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table channel_tbl; // Send a High Priority Message to the Operations and Trading Channels // Assuming the Operations and Trading Channels have been configured in the Administration Manager // Create a table holding Channel names channel_tbl = Table.tableNew("channel_tbl"); channel_tbl.addCol("channel_name", COL_TYPE_ENUM.COL_STRING); channel_tbl.addNumRows(2); channel_tbl.setString("channel_name", 1, "Operations"); channel_tbl.setString("channel_name", 2, "Trading"); Broadcast.sendMessageToList("Confirmation Needs to be sent for transaction number 24545", BROADCAST_PRIORITIES.HIGH_PRIORITY, BROADCAST_CATEGORIES.CHANNEL, channel_tbl); channel_tbl.destroy(); } }

### `getReceiverNames`

```java
public static Table getReceiverNames() throws OException
```

Returns a table of all users in the system that are eligible to receive Broadcast Messages. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** BROADCAST_GetReceiverNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table receiver_name; // get Receiver names receiver_name = Broadcast.getReceiverNames(); } }

### `getChannelNames`

```java
public static Table getChannelNames() throws OException
```

Returns a table of all the Broadcast Channels of which the user is a member. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** BROADCAST_GetChannelNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table channel_name; // get Broadcast channel names channel_name = Broadcast.getChannelNames(); } }

### `alertGetReceivers`

```java
public static Table alertGetReceivers() throws OException
```

This function returns a 4 column table comprised of Personnel entries with an Int User personnel type. Alerts can be sent to one or more of these personnel entries. The table returned contains an integer column containing the personnel id (id_name), a string column containing the personnel name (name), a string column containing the personnel entries first name (first_name), and a string column containing the personnel entries last name (last_name). Note: ALERT_ functions do not pop-up alert windows. This function should be used when creating alerts to send. The personnel entries that you can send alerts to are found in this Table. The function should be used in conjunction with the alertCreateNewAlert function. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** ALERT_GetReceivers

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table receiver_person_list, receiver_group_list; // Retrieve back a Table of Receivers receiver_person_list = Broadcast.alertGetReceivers(); // Retrieve back a Table of Receiver Groups (Functional Groups) receiver_group_list = Broadcast.alertGetReceiverGroups(); } }

### `alertGetReceiverGroups`

```java
public static Table alertGetReceiverGroups() throws OException
```

This function returns a 2 column table comprised of all the functional groups in the system. Alerts can be sent to one or more of these groups. The table contains an integer column containing the group id and a string column containing the group name. Note: ALERT_ functions do not pop-up alert windows. This function should be used when creating alerts to send. The groups that you can send alerts to are found in this Table. The function should be used in conjunction with the alertCreateNewAlert function. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** ALERT_GetReceiverGroups

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table receiver_person_list, receiver_group_list; // Retrieve back a Table of Receivers receiver_person_list = Broadcast.alertGetReceivers(); // Retrieve back a Table of Receiver Groups (Functional Groups) receiver_group_list = Broadcast.alertGetReceiverGroups(); } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, ALERT_SYSTEM_CATEGORY_TYPES category) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. This function was added to support user defined alert categories. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index

**Throws**
- OException - Throws OException on error.

**AvsFunction:** ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category)); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, ALERT_SYSTEM_CATEGORY_TYPES category, java.lang.String subcategory) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string

**Throws**
- OException

**AvsFunction:** ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, ALERT_SYSTEM_CATEGORY_TYPES category, java.lang.String subcategory, int category_data_id) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. This function was added to support user defined alert categories. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string
- category_data_id - int , user supplied data number associated with the category. Can be 0. For example. ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT category would have an agreement_id as the category_data_id.

**Throws**
- OException - Throws OException on error.

**AvsFunction:** ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, ALERT_SYSTEM_CATEGORY_TYPES category, java.lang.String subcategory, int category_data_id, int severity) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. This function was added to support user defined alert categories. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string
- category_data_id - int , user supplied data number associated with the category. Can be 0. For example. ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT category would have an agreement_id as the category_data_id.
- severity - int , a integer number supplied by user to alert. Either positive or 0.

**Throws**
- OException - Throws OException on error.

**AvsFunction:** ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, ALERT_SYSTEM_CATEGORY_TYPES category, java.lang.String subcategory, int category_data_id, int severity, int allow_close_all_flag) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string
- category_data_id - int , user supplied data number associated with the category. Can be 0. For example. ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT category would have an agreement_id as the category_data_id.
- severity - int , a integer number supplied by user to alert. Either positive or 0.
- allow_close_all_flag - int , 1 means any receiver can do a close all the alert. This would set the alert_general_status to closed.

**Throws**
- OException

**AvsFunction:** ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity, allow_close_all); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, ALERT_SYSTEM_CATEGORY_TYPES category, java.lang.String subcategory, int category_data_id, int severity, int allow_close_all_flag, int effective_date) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string
- category_data_id - int , user supplied data number associated with the category. Can be 0. For example. ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT category would have an agreement_id as the category_data_id.
- severity - int , a integer number supplied by user to alert. Either positive or 0.
- allow_close_all_flag - int , 1 means any receiver can do a close all the alert. This would set the alert_general_status to closed.
- effective_date - int , user supplied date as the date the alert becomes effective. If it is passed in as 0, the effective date would default to the creation date of the alert

**Throws**
- OException

**AvsFunction:** ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity, allow_close_all, effective_date); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertChangeStatusAlert`

```java
public static int alertChangeStatusAlert( Table alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES to_receipt_status) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- alert_table - Table , this is a three column table 1st column int - alert_id of alert that you are changing 2nd column int - receiver id - either personnel id or func_group_id 3rd column int - receiver type - describes receiver_id receiver type 0 .. Person and 1 .. Group.
- to_receipt_status - ALERT_SYSTEM_RECEIPT_STATUS_TYPES , values allowed are system defined for - O -Open - 1 -Closed - 2 - Read - 3 - Unread and additional user defined ones that may have been added to ALERT_RECEIPT_STATUS Table. Status of Reassigned is not allowed here.

**Throws**
- OException

**AvsFunction:** ALERT_ChangeStatusAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, user_id, alert_id, alertStatus; String comments, user; Table alert_table; OConsole.oprint("\nSTART of ALERT_ChangeStatusAlert Script"); //Setup Receiver Table alert_table = Table.tableNew("ALERT_ChangeStatusAlert_TABLE"); alert_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_type", COL_TYPE_ENUM.COL_INT); alert_table.addRow(); //Change status of alert, using alert id form "alert_entries" table alert_id = 20010; user = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user); alert_table.setInt("receiver_id", 1, user_id); alert_table.setInt("receiver_type", 1, 0); //0=User alert_table.setInt("alert_id", 1, alert_id); comments = "Changing status to read"; //Comment for status change alertStatus = 2; //Change alert status and check if successful retval = Broadcast.alertChangeStatusAlert(alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.fromInt(alertStatus)); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Changed Alert Status"); OConsole.oprint("\nEnd of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to change alert status"); OConsole.oprint("\nEND of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitFail(); } } } user_name = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user_name); alert_rec.setInt(1, row, user_id); alert_rec.setInt(2, row, 0); // person alert_rec.setInt(3, row, 1); // must close row = alert_rec.addRow(); group_id = receiver_group_list.getInt(1, 1); alert_rec.setInt(1, row, group_id); alert_rec.setInt(2, row, 1); // group alert_rec.setInt(3, row, 1); // must close today = OCalendar.today(); alert_id = Broadcast.alertCreateNewAlert(alert_rec, ALERT_PRIORITY_TYPES.ALERT_NORMAL, "these are the alert details", ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT, "test subcategory", 20001, 2, 1, today); if (alert_id > 0){ row = alert_id_table.addRow(); alert_id_table.setInt(1, row, alert_id); alert_id_table.setInt(2, row, user_id); alert_id_table.setInt(3, row, 0); // receiver type is person ret = Broadcast.alertChangeStatusAlert(alert_id_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.RECEIPT_READ); // read } OConsole.oprint("\n Script Finished\n"); Util.exitSucceed(); } }

### `alertChangeStatusAlert`

```java
public static int alertChangeStatusAlert( Table alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES to_receipt_status, java.lang.String comments) throws OException
```

This function will change the receipt status on existing alert receipt records. This means you can mark an alert as read, unread, closed for specific receivers. Each entry in the alert_table will be examined whether its receipt_status can be changed. If possible, the receipt will be changed (alert_receipt_table is updated), comments are added. Note: ALERT_ functions do not pop-up alert windows. This function can be used in conjunction with alertGetReceivers ( ) alertGetReceiverGroups () to get tables of allowable receivers and alertCreateNewAlert (...) to create an alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- alert_table - Table , this is a three column table 1st column int - alert_id of alert that you are changing 2nd column int - receiver id - either personnel id or func_group_id 3rd column int - receiver type - describes receiver_id receiver type 0 .. Person and 1 .. Group.
- to_receipt_status - ALERT_SYSTEM_RECEIPT_STATUS_TYPES , values allowed are system defined for - O -Open - 1 -Closed - 2 - Read - 3 - Unread and additional user defined ones that may have been added to ALERT_RECEIPT_STATUS Table. Status of Reassigned is not allowed here.
- comments -

**Throws**
- OException

**AvsFunction:** ALERT_ChangeStatusAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, user_id, alert_id, alertStatus; String comments, user; Table alert_table; OConsole.oprint("\nSTART of ALERT_ChangeStatusAlert Script"); //Setup Receiver Table alert_table = Table.tableNew("ALERT_ChangeStatusAlert_TABLE"); alert_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_type", COL_TYPE_ENUM.COL_INT); alert_table.addRow(); //Change status of alert, using alert id form "alert_entries" table alert_id = 20010; user = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user); alert_table.setInt("receiver_id", 1, user_id); alert_table.setInt("receiver_type", 1, 0); //0=User alert_table.setInt("alert_id", 1, alert_id); comments = "Changing status to read"; //Comment for status change alertStatus = 2; //Change alert status and check if successful retval = Broadcast.alertChangeStatusAlert(alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.fromInt(alertStatus), comments); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Changed Alert Status"); OConsole.oprint("\nEnd of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to change alert status"); OConsole.oprint("\nEND of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitFail(); } } }

### `alertCloseForAllAlert`

```java
public static int alertCloseForAllAlert( Table alert_id_table) throws OException
```

This functions performs a 'close all' action on a list of alert ids. When performing the 'close all' action the status (alert_general_status_id) is changed to closed for each alert passed in. Once an alert is set to closed no changes can be made to it. The alert must have the 'allow close all' flag to be set. This flag allows any receiver that is either in one of the functional groups or one of the direct receivers to perform this function. The function accepts a table of alert id's, and attempts to perform a 'close all' on each id. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers and alertCreateNewAlert (..) to create the alert alertChangeStatusAlert (..) to change a receipt status Prerequisites: Rule 1: You must have Security Privilege ALERT_CLOSE_FOR_ALL id of 10030 AND be a member of one of the receiver functional groups or one of the person receivers AND the any user can close flag must have been set. OR Rule 2: Have System Administration access i.e.. Have Security Privilege ALERT_SYSTEM_CLOSE_OVERRIDE id of 10040 GUI: From the alert window. Select one or more rows in the alert log and press the push button close_for_all. Note: ALERT_ functions do not pop-up alert windows. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- alert_id_table - Table , 1 column table Column , int - alert_id - for the alert to be closed Each row can be a different alert. Restrictions are that you must be a member of the receivers and that the alert was set up with a allow_close_for_all flag as true when the alert was created.

**Throws**
- OException

**AvsFunction:** ALERT_CloseForAllAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table receiver_person_list; Table receiver_group_list; Table alert_id_table; Table alert_rec; Table alert_close_all; int today; int user_id; String user_name; int alert_id, alert_id2; int row; int ret; int group_id; OConsole.oprint("\n Script Started\n"); // table of receivers alert_rec = Table.tableNew("rec"); alert_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); alert_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); alert_rec.addCol("close_flag", COL_TYPE_ENUM.COL_INT); // table of alerts alert_id_table = Table.tableNew("alerts"); alert_id_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_id_table.addCol("rec_id", COL_TYPE_ENUM.COL_INT); alert_id_table.addCol("rec_type", COL_TYPE_ENUM.COL_INT); receiver_person_list = Broadcast.alertGetReceivers(); receiver_group_list = Broadcast.alertGetReceiverGroups(); row = alert_rec.addRow(); user_name = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user_name); alert_rec.setInt(1, row, user_id); alert_rec.setInt(2, row, 0); // person alert_rec.setInt(3, row, 1); // must close row = alert_rec.addRow(); group_id = receiver_group_list.getInt(1, 1); alert_rec.setInt(1, row, group_id); alert_rec.setInt(2, row, 1); // group alert_rec.setInt(3, row, 1); // must close today = OCalendar.today(); alert_id = Broadcast.alertCreateNewAlert(alert_rec, ALERT_PRIORITY_TYPES.ALERT_NORMAL, "these are the alert details", ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT, "test subcategory", 20001, 2, 1, today); if (alert_id > 0){ row = alert_id_table.addRow(); alert_id_table.setInt(1, row, alert_id); alert_id_table.setInt(2, row, user_id); alert_id_table.setInt(3, row, 0); // receiver type is person ret = Broadcast.alertChangeStatusAlert(alert_id_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.RECEIPT_READ, "changing status to read for me"); // read } alert_id2 = Broadcast.alertCreateNewAlert(alert_rec, ALERT_PRIORITY_TYPES.ALERT_HIGH, "these are the alert2 details", ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT, "test subcategory", 20001, 2, 1, today); if (alert_id > 0 && alert_id2 > 0){ alert_close_all = Table.tableNew("close_all"); alert_close_all.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_close_all.addRow(); alert_close_all.addRow(); alert_close_all.setInt(1, 1, alert_id); alert_close_all.setInt(1, 2, alert_id2); ret = Broadcast.alertCloseForAllAlert(alert_close_all); } OConsole.oprint("\n Script Finished\n"); Util.exitSucceed(); } }

### `alertProcessPendingAlerts`

```java
public static int alertProcessPendingAlerts(int run_date) throws OException
```

This script function will create and publish pending alerts. The processing works as follows. Based on the date passed in, the table alert_pending is examined to determine which pending alerts meet the criteria of having a start date prior to and including the rundate. New Alerts are then created based on the pending alert and are published to the receivers. After the alert is published, the entry in the alert_pending table is examined to determine whether the alert will be published periodically or not. If the alert has a frequency of single, it is marked as inactive in the alert_pending table. If the alert has a frequency of periodic, a new start date is computed and stored in the alert_pending table based on the current start date and offset. If the start date cannot be rolled, the pending alert is marked as inactive. The inactive pending alerts are left in the tables, until they are purged. The user will determine when they want to publish Pending alerts. Note: ALERT_ functions do not pop-up alert windows. All pending alerts that are not active with start dates up to and including the run date are processed. If the run date is invalid (i.e.. negative or 0), the system will use the current business date. Prerequisites: It makes sense to create pending alerts first. You would do so from the party agreement window in the reference manager. You would select the Alerts panel and press the push button for Add Alerts. Without pending alerts, the script function would return 0 meaning nothing to process. Context: None. Security: Security Privileges of 10100 Process Pending Alerts AND 10050 Send Alerts are both required to publish pending alerts MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- run_date - int , This julian date controls which pending alerts will be processed. All pending alerts that are not active with start dates up to and including the run date are processed. If the run date is invalid (ie. negative or 0), the system will use the current business date.

**Throws**
- OException

**AvsFunction:** ALERT_ProcessPendingAlerts

### `tablePublishRV`

```java
public static int tablePublishRV( Table table, java.lang.String subject, int msg_type) throws OException
```

This function will publish a single row of a valid OLF Table to the local host or global network in TIBCO Rendezvous (tm) Active Enterprise format(AE). Each column name in the table's row is sent out as the AE formats field name. Each column value in the table's row is sent out at the AE formats field value. The subject argument is the TIBCO Rendezvous (tm) message subject. The function prepends the subject with "_LOCAL.<user login>.MSG_TYPE_ENUM.USER_RV_ADAPTER" if publishing with the argument ECOM_SCOPE.LOCAL_MSG; and "<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" if publishing with the argument ECOM_SCOPE.EXTERNAL_MSG. This function will publish a table in TIBCO Rendezvous (tm) AE format, not the OLF Table format. If publishing with msg_type=ECOM_SCOPE.LOCAL_MSG, the subject is prepended with "_LOCAL.<user login>.MSG_TYPE_ENUM.USER_RV_ADAPTER". the <user login> refers to the computer users login and not the OLF application login; if publishing with msg_type=ECOM_SCOPE.EXTERNAL_MSG the subject is prepended with "<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - this is a valid table returned by tableNew ()
- subject - this is a character string. If this argument is NULL, the message subject will consist only of the prepended string in the format "_LOCAL.<user login>.MSG_TYPE_ENUM.USER_RV_ADAPTER" if publishing with the argument ECOM_SCOPE.LOCAL_MSG; and "<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" if publishing with the argument ECOM_SCOPE.EXTERNAL_MSG.
- msg_type - argument is ECOM_SCOPE.LOCAL_MSG if publishing to the local host; ECOM_SCOPE.EXTERNAL_MSG if publishing to all of the TIBCO Rendezvous (tm) network.

**Throws**
- OException

**AvsFunction:** TABLE_PublishRV

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //this script gives examples of some of the functions available for publishing to a TIBCO Rendezvous (tm) network String subject = "myscript.test"; Table test_t = Table.tableNew(); int row = 1; test_t.addCols("I(id),S(String)"); test_t.addRow(); test_t.setRowValues(row, "1,(PUBLISH local)"); Services.publishLocal(test_t, subject); test_t.setRowValues(row, "2,(PUBLISH global)"); Services.publishGlobal(test_t, subject); // publish the first row of the table as an ECOM_SCOPE.EXTERNAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.EXTERNAL_MSG.toInt()); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishGlobalRV(test_t, subject); // add another row and publish it test_t.addRow(); row = 2; // publish the second row of the table as a ECOM_SCOPE.LOCAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 2)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.LOCAL_MSG.toInt()); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "3,(PUBLISH RV 2)"); Broadcast.tablePublishLocalRV(test_t, subject); test_t.destroy(); } }

### `tablePublishRV`

```java
public static int tablePublishRV( Table table, java.lang.String subject, int msg_type, int row) throws OException
```

This function will publish a single row of a valid OLF Table to the local host or global network in TIBCO Rendezvous (tm) Active Enterprise format(AE). Each column name in the table's row is sent out as the AE formats field name. Each column value in the table's row is sent out at the AE formats field value. The subject argument is the TIBCO Rendezvous (tm) message subject. The function prepends the subject with "_LOCAL.<user login>.MSG_TYPE_ENUM.USER_RV_ADAPTER" if publishing with the argument ECOM_SCOPE.LOCAL_MSG; and "<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" if publishing with the argument ECOM_SCOPE.EXTERNAL_MSG. This function will publish a table in TIBCO Rendezvous (tm) AE format, not the OLF Table format. If publishing with msg_type=ECOM_SCOPE.LOCAL_MSG, the subject is prepended with "_LOCAL.<user login>.MSG_TYPE_ENUM.USER_RV_ADAPTER". the <user login> refers to the computer users login and not the OLF application login; if publishing with msg_type=ECOM_SCOPE.EXTERNAL_MSG the subject is prepended with "<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - this is a valid table returned by tableNew ()
- subject - this is a character string. If this argument is NULL, the message subject will consist only of the prepended string in the format "_LOCAL.<user login>.MSG_TYPE_ENUM.USER_RV_ADAPTER" if publishing with the argument ECOM_SCOPE.LOCAL_MSG; and "<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" if publishing with the argument ECOM_SCOPE.EXTERNAL_MSG.
- msg_type - argument is ECOM_SCOPE.LOCAL_MSG if publishing to the local host; ECOM_SCOPE.EXTERNAL_MSG if publishing to all of the TIBCO Rendezvous (tm) network.
- row - the row number of the table to publish, must be > 0

**Throws**
- OException

**AvsFunction:** TABLE_PublishRV

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //this script gives examples of some of the functions available for publishing to a TIBCO Rendezvous (tm) network String subject = "myscript.test"; Table test_t = Table.tableNew(); int row = 1; test_t.addCols("I(id),S(String)"); test_t.addRow(); test_t.setRowValues(row, "1,(PUBLISH local)"); Services.publishLocal(test_t, subject); test_t.setRowValues(row, "2,(PUBLISH global)"); Services.publishGlobal(test_t, subject); // publish the first row of the table as an ECOM_SCOPE.EXTERNAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.EXTERNAL_MSG.toInt(), row); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishGlobalRV(test_t, subject, row); // add another row and publish it test_t.addRow(); row = 2; // publish the second row of the table as a ECOM_SCOPE.LOCAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 2)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.LOCAL_MSG.toInt(), row); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "3,(PUBLISH RV 2)"); Broadcast.tablePublishLocalRV(test_t, subject, row); test_t.destroy(); } }

### `tablePublishGlobalRV`

```java
public static int tablePublishGlobalRV( Table table, java.lang.String subject) throws OException
```

This function will publish a single row of a valid OLF Table to the entire network in the TIBCO Rendezvous (tm) Active Enterprise format(AE). Each column name in the table's row is sent out as the AE formats field name. Each column value in the table's row is sent out at the AE formats field value. The subject argument is the TIBCO Rendezvous (tm) message subject. The function prepends the subject with "_LOCAL.<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" This function will publish a table in TIBCO Rendezvous (tm) AE format, not the OLF Table format. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - this is a valid table returned by tableNew ()
- subject - this is a character string. If this argument is NULL, the message subject will consist only of the prepended string in the format "<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER"

**Throws**
- OException

**AvsFunction:** TABLE_PublishGlobalRV

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //this script gives examples of some of the functions available for publishing to a TIBCO Rendezvous (tm) network String subject = "myscript.test"; Table test_t = Table.tableNew(); int row = 1; test_t.addCols("I(id),S(String)"); test_t.addRow(); test_t.setRowValues(row, "1,(PUBLISH local)"); Services.publishLocal(test_t, subject); test_t.setRowValues(row, "2,(PUBLISH global)"); Services.publishGlobal(test_t, subject); // publish the first row of the table as an ECOM_SCOPE.EXTERNAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.EXTERNAL_MSG.toInt()); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishGlobalRV(test_t, subject); // add another row and publish it test_t.addRow(); row = 2; // publish the second row of the table as a ECOM_SCOPE.LOCAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 2)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.LOCAL_MSG.toInt()); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "3,(PUBLISH RV 2)"); Broadcast.tablePublishLocalRV(test_t, subject); test_t.destroy(); } }

### `tablePublishGlobalRV`

```java
public static int tablePublishGlobalRV( Table table, java.lang.String subject, int row) throws OException
```

This function will publish a single row of a valid OLF Table to the entire network in the TIBCO Rendezvous (tm) Active Enterprise format(AE). Each column name in the table's row is sent out as the AE formats field name. Each column value in the table's row is sent out at the AE formats field value. The subject argument is the TIBCO Rendezvous (tm) message subject. The function prepends the subject with "_LOCAL.<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" This function will publish a table in TIBCO Rendezvous (tm) AE format, not the OLF Table format. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - this is a valid table returned by tableNew ()
- subject - this is a character string. If this argument is NULL, the message subject will consist only of the prepended string in the format "<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER"
- row - the row number of the table to publish, must be > 0

**Throws**
- OException

**AvsFunction:** TABLE_PublishGlobalRV

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //this script gives examples of some of the functions available for publishing to a TIBCO Rendezvous (tm) network String subject = "myscript.test"; Table test_t = Table.tableNew(); int row = 1; test_t.addCols("I(id),S(String)"); test_t.addRow(); test_t.setRowValues(row, "1,(PUBLISH local)"); Services.publishLocal(test_t, subject); test_t.setRowValues(row, "2,(PUBLISH global)"); Services.publishGlobal(test_t, subject); // publish the first row of the table as an ECOM_SCOPE.EXTERNAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.EXTERNAL_MSG.toInt(), row); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishGlobalRV(test_t, subject, row); // add another row and publish it test_t.addRow(); row = 2; // publish the second row of the table as a ECOM_SCOPE.LOCAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 2)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.LOCAL_MSG.toInt(), row); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "3,(PUBLISH RV 2)"); Broadcast.tablePublishLocalRV(test_t, subject, row); test_t.destroy(); } }

### `tablePublishLocalRV`

```java
public static int tablePublishLocalRV( Table table, java.lang.String subject) throws OException
```

This function will publish a single row of a valid OLF Table to the local host in the TIBCO Rendezvous (tm) Active Enterprise format(AE). Each column name in the table's row is sent out as the AE formats field name. Each column value in the table's row is sent out at the AE formats field value. The subject argument is the TIBCO Rendezvous (tm) message subject. The function prepends the subject with "_LOCAL.<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" This function will publish a table in TIBCO Rendezvous (tm) AE format, not the OLF Table format. the subject is prepended with "_LOCAL.<user login>.MSG_TYPE_ENUM.USER_RV_ADAPTER". the <user login> refers to the computer users login and not the OLF application login. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - this is a valid table returned by tableNew ()
- subject - this is a character string. If this argument is NULL, the message subject will consist only of the prepended string in the format "_LOCAL.<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER"

**Throws**
- OException

**AvsFunction:** TABLE_PublishLocalRV

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //this script gives examples of some of the functions available for publishing to a TIBCO Rendezvous (tm) network String subject = "myscript.test"; Table test_t = Table.tableNew(); int row = 1; test_t.addCols("I(id),S(String)"); test_t.addRow(); test_t.setRowValues(row, "1,(PUBLISH local)"); Services.publishLocal(test_t, subject); test_t.setRowValues(row, "2,(PUBLISH global)"); Services.publishGlobal(test_t, subject); // publish the first row of the table as an ECOM_SCOPE.EXTERNAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.EXTERNAL_MSG.toInt()); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishGlobalRV(test_t, subject); // add another row and publish it test_t.addRow(); row = 2; // publish the second row of the table as a ECOM_SCOPE.LOCAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 2)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.LOCAL_MSG.toInt()); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "3,(PUBLISH RV 2)"); Broadcast.tablePublishLocalRV(test_t, subject); test_t.destroy(); } }

### `tablePublishLocalRV`

```java
public static int tablePublishLocalRV( Table table, java.lang.String subject, int row) throws OException
```

This function will publish a single row of a valid OLF Table to the local host in the TIBCO Rendezvous (tm) Active Enterprise format(AE). Each column name in the table's row is sent out as the AE formats field name. Each column value in the table's row is sent out at the AE formats field value. The subject argument is the TIBCO Rendezvous (tm) message subject. The function prepends the subject with "_LOCAL.<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER" This function will publish a table in TIBCO Rendezvous (tm) AE format, not the OLF Table format. the subject is prepended with "_LOCAL.<user login>.MSG_TYPE_ENUM.USER_RV_ADAPTER". the <user login> refers to the computer users login and not the OLF application login. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - this is a valid table returned by tableNew ()
- subject - this is a character string. If this argument is NULL, the message subject will consist only of the prepended string in the format "_LOCAL.<db name>.<server name>.MSG_TYPE_ENUM.USER_RV_ADAPTER"
- row - the row number of the table to publish, must be > 0

**Throws**
- OException

**AvsFunction:** TABLE_PublishLocalRV

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //this script gives examples of some of the functions available for publishing to a TIBCO Rendezvous (tm) network String subject = "myscript.test"; Table test_t = Table.tableNew(); int row = 1; test_t.addCols("I(id),S(String)"); test_t.addRow(); test_t.setRowValues(row, "1,(PUBLISH local)"); Services.publishLocal(test_t, subject); test_t.setRowValues(row, "2,(PUBLISH global)"); Services.publishGlobal(test_t, subject); // publish the first row of the table as an ECOM_SCOPE.EXTERNAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.EXTERNAL_MSG.toInt(), row); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishGlobalRV(test_t, subject, row); // add another row and publish it test_t.addRow(); row = 2; // publish the second row of the table as a ECOM_SCOPE.LOCAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 2)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.LOCAL_MSG.toInt(), row); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "3,(PUBLISH RV 2)"); Broadcast.tablePublishLocalRV(test_t, subject, row); test_t.destroy(); } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, int category) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert.

**Parameters**
- receivers -
- priority -
- details -
- category -

**Throws**
- OException

**AvsFunction:** OTK_ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category)); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, int category, java.lang.String subcategory) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. This function was added to support user defined alert categories. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert.

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string

**Throws**
- OException - Throws OException on error.

**AvsFunction:** OTK_ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, int category, java.lang.String subcategory, int category_data_id) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert.

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string
- category_data_id - int , user supplied data number associated with the category. Can be 0. For example. ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT category would have an agreement_id as the category_data_id.

**Throws**
- OException

**AvsFunction:** OTK_ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, int category, java.lang.String subcategory, int category_data_id, int severity) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert.

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string
- category_data_id - int , user supplied data number associated with the category. Can be 0. For example. ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT category would have an agreement_id as the category_data_id.
- severity - int , a integer number supplied by user to alert. Either positive or 0.

**Throws**
- OException

**AvsFunction:** OTK_ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, int category, java.lang.String subcategory, int category_data_id, int severity, int allow_close_all_flag) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. This function was added to support user defined alert categories. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert.

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string
- category_data_id - int , user supplied data number associated with the category. Can be 0. For example. ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT category would have an agreement_id as the category_data_id.
- severity - int , a integer number supplied by user to alert. Either positive or 0.
- allow_close_all_flag - int , 1 means any receiver can do a close all the alert. This would set the alert_general_status to closed.

**Throws**
- OException - Throws OException on error.

**AvsFunction:** OTK_ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity, allow_close_all); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertCreateNewAlert`

```java
public static int alertCreateNewAlert( Table receivers, ALERT_PRIORITY_TYPES priority, java.lang.String details, int category, java.lang.String subcategory, int category_data_id, int severity, int allow_close_all_flag, int effective_date) throws OException
```

This function will create a new alert in the system. This means a new alert entry will be added to alert_entries table and new records will be added to the alert_receipt table and alert_receipt_history table. One for each receiver entry in the receivers table. If you are a receiver of an alert and you have the alert window open and are receiving updates, the alert will populate your window. This function was added to support user defined alert categories. Note: ALERT_ functions do not pop-up alert windows. Can be used in conjunction with alertGetReceivers () and alertGetReceiverGroups () to get tables of valid receivers. Security: ALERT_Send security privilege id of 10050 is required to create an alert. GUI: This function performs the same function as a gui process from the alert window. Open alert window, press new pushbutton. A modal window will open up. Set severity to 2, category to agreement, subcategory to any string, category data number to 20001, set effective date to today and select any user can close flag. Select 2 receivers, General functional group and yourself in the list. Select must close for both. Type details for alert and press send normal pushbutton. This performs the same function as the code snipet. The send creates the alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- receivers - Table , this is a 3 column table with the receivers that are being sent the alert. Column 1 - int -receiver id which is either a user_id or a functional_group id. Column 2 - int - receiver_type Either 0 -Person or 1 -Group This field is describing the receiver id. Column 3 - int - must close flag. Either 1 - means this receiver MUST close the alert. or 0 - doesn't have to do a close on the alert.
- priority - ALERT_PRIORITY_TYPES , 1 - high, 0 - low High means mark the message as high. Depending on your version and settings, this may highlight the message in red. No window will pop up automatically. Low means that the message is sent without special marking.
- details - 256 char string with the alert details
- category - ALERT_SYSTEM_CATEGORY_TYPES , an id from the ALERT_CATEGORIES Table. Some are system defined( values < 20000) defined in ALERT_SYSTEM_CATEGORY_TYPES and others are user defined through static data or on the alert window ie.Alert Administration/Create Alert Categories. System values are 1 agreement, 2 transaction, 3 organization, 4 index
- subcategory - user supplied string
- category_data_id - int , user supplied data number associated with the category. Can be 0. For example. ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT category would have an agreement_id as the category_data_id.
- severity - int , a integer number supplied by user to alert. Either positive or 0.
- allow_close_all_flag - int , 1 means any receiver can do a close all the alert. This would set the alert_general_status to closed.
- effective_date - int , user supplied date as the date the alert becomes effective. If it is passed in as 0, the effective date would default to the creation date of the alert

**Throws**
- OException - Throws OException on error.

**AvsFunction:** OTK_ALERT_CreateNewAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity, allow_close_all, effective_date); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }

### `alertChangeStatusAlert`

```java
public static int alertChangeStatusAlert( Table alert_table, int to_receipt_status) throws OException
```

No description documented.

**Parameters**
- alert_table -
- to_receipt_status -

**Throws**
- OException

**AvsFunction:** OTK_ALERT_ChangeStatusAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, user_id, alert_id, alertStatus; String comments, user; Table alert_table; OConsole.oprint("\nSTART of ALERT_ChangeStatusAlert Script"); //Setup Receiver Table alert_table = Table.tableNew("ALERT_ChangeStatusAlert_TABLE"); alert_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_type", COL_TYPE_ENUM.COL_INT); alert_table.addRow(); //Change status of alert, using alert id form "alert_entries" table alert_id = 20010; user = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user); alert_table.setInt("receiver_id", 1, user_id); alert_table.setInt("receiver_type", 1, 0); //0=User alert_table.setInt("alert_id", 1, alert_id); comments = "Changing status to read"; //Comment for status change alertStatus = 2; //Change alert status and check if successful retval = Broadcast.alertChangeStatusAlert(alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.fromInt(alertStatus)); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Changed Alert Status"); OConsole.oprint("\nEnd of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to change alert status"); OConsole.oprint("\nEND of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitFail(); } } }

### `alertChangeStatusAlert`

```java
public static int alertChangeStatusAlert( Table alert_table, int to_receipt_status, java.lang.String comments) throws OException
```

This function will change the receipt status on existing alert receipt records. This means you can mark an alert as read, unread, closed for specific receivers. Each entry in the alert_table will be examined whether its receipt_status can be changed. If possible, the receipt will be changed (alert_receipt_table is updated), comments are added. This function was added to support user defined status types. Note: ALERT_ functions do not pop-up alert windows. This function can be used in conjunction with alertGetReceivers ( ) alertGetReceiverGroups () to get tables of allowable receivers and alertCreateNewAlert (...) to create an alert. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- alert_table - Table , this is a three column table 1st column int - alert_id of alert that you are changing 2nd column int - receiver id - either personnel id or func_group_id 3rd column int - receiver type - describes receiver_id receiver type 0 .. Person and 1 .. Group.
- to_receipt_status - ALERT_SYSTEM_RECEIPT_STATUS_TYPES , values allowed are system defined for - O -Open - 1 -Closed - 2 - Read - 3 - Unread and additional user defined ones that may have been added to ALERT_RECEIPT_STATUS Table. Status of Reassigned is not allowed here.
- comments -

**Throws**
- OException - Throws OException on error.

**AvsFunction:** OTK_ALERT_ChangeStatusAlert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, user_id, alert_id, alertStatus; String comments, user; Table alert_table; OConsole.oprint("\nSTART of ALERT_ChangeStatusAlert Script"); //Setup Receiver Table alert_table = Table.tableNew("ALERT_ChangeStatusAlert_TABLE"); alert_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_type", COL_TYPE_ENUM.COL_INT); alert_table.addRow(); //Change status of alert, using alert id form "alert_entries" table alert_id = 20010; user = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user); alert_table.setInt("receiver_id", 1, user_id); alert_table.setInt("receiver_type", 1, 0); //0=User alert_table.setInt("alert_id", 1, alert_id); comments = "Changing status to read"; //Comment for status change alertStatus = 2; //Change alert status and check if successful retval = Broadcast.alertChangeStatusAlert(alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.fromInt(alertStatus), comments); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Changed Alert Status"); OConsole.oprint("\nEnd of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to change alert status"); OConsole.oprint("\nEND of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitFail(); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Send a High Priority Message to the Operations Channel // Assuming the Operations Channel has been configured in the Administration Manager String channel_name = "Operations"; Broadcast.sendMessage("Confirmation Needs to be sent for transaction number 24545", BROADCAST_PRIORITIES.HIGH_PRIORITY, BROADCAST_CATEGORIES.CHANNEL, channel_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table channel_tbl; // Send a High Priority Message to the Operations and Trading Channels // Assuming the Operations and Trading Channels have been configured in the Administration Manager // Create a table holding Channel names channel_tbl = Table.tableNew("channel_tbl"); channel_tbl.addCol("channel_name", COL_TYPE_ENUM.COL_STRING); channel_tbl.addNumRows(2); channel_tbl.setString("channel_name", 1, "Operations"); channel_tbl.setString("channel_name", 2, "Trading"); Broadcast.sendMessageToList("Confirmation Needs to be sent for transaction number 24545", BROADCAST_PRIORITIES.HIGH_PRIORITY, BROADCAST_CATEGORIES.CHANNEL, channel_tbl); channel_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table receiver_name; // get Receiver names receiver_name = Broadcast.getReceiverNames(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table channel_name; // get Broadcast channel names channel_name = Broadcast.getChannelNames(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table receiver_person_list, receiver_group_list; // Retrieve back a Table of Receivers receiver_person_list = Broadcast.alertGetReceivers(); // Retrieve back a Table of Receiver Groups (Functional Groups) receiver_group_list = Broadcast.alertGetReceiverGroups(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category)); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity, allow_close_all); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tbl_rec; int ret, priority, category, category_data_id, severity, allow_close_all, effective_date; String alert_details, sub_category; tbl_rec = Table.tableNew(); tbl_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); tbl_rec.addCol("must_close_flag", COL_TYPE_ENUM.COL_INT); tbl_rec.addRow(); tbl_rec.setInt("rec_id", 1, Ref.getUserId()); tbl_rec.setInt("rec_type", 1, 0); //Person tbl_rec.setInt("must_close_flag", 1, 0); priority = 0; alert_details = "these are the alert details"; category = 1; //agreement sub_category = "test subcategory"; category_data_id = 0; severity = 0; allow_close_all = 1; // any receiver can do a close all the alert effective_date = 0; //today ret = Broadcast.alertCreateNewAlert(tbl_rec, ALERT_PRIORITY_TYPES.fromInt(priority), alert_details, ALERT_SYSTEM_CATEGORY_TYPES.fromInt(category), sub_category, category_data_id, severity, allow_close_all, effective_date); if (ret > 0){ OConsole.oprint("Alert is created with id: " + ret); } else { OConsole.oprint("Error creating new alert."); } if (Table.isTableValid(tbl_rec) == 1){ tbl_rec.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, user_id, alert_id, alertStatus; String comments, user; Table alert_table; OConsole.oprint("\nSTART of ALERT_ChangeStatusAlert Script"); //Setup Receiver Table alert_table = Table.tableNew("ALERT_ChangeStatusAlert_TABLE"); alert_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_type", COL_TYPE_ENUM.COL_INT); alert_table.addRow(); //Change status of alert, using alert id form "alert_entries" table alert_id = 20010; user = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user); alert_table.setInt("receiver_id", 1, user_id); alert_table.setInt("receiver_type", 1, 0); //0=User alert_table.setInt("alert_id", 1, alert_id); comments = "Changing status to read"; //Comment for status change alertStatus = 2; //Change alert status and check if successful retval = Broadcast.alertChangeStatusAlert(alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.fromInt(alertStatus)); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Changed Alert Status"); OConsole.oprint("\nEnd of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to change alert status"); OConsole.oprint("\nEND of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitFail(); } } } user_name = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user_name); alert_rec.setInt(1, row, user_id); alert_rec.setInt(2, row, 0); // person alert_rec.setInt(3, row, 1); // must close row = alert_rec.addRow(); group_id = receiver_group_list.getInt(1, 1); alert_rec.setInt(1, row, group_id); alert_rec.setInt(2, row, 1); // group alert_rec.setInt(3, row, 1); // must close today = OCalendar.today(); alert_id = Broadcast.alertCreateNewAlert(alert_rec, ALERT_PRIORITY_TYPES.ALERT_NORMAL, "these are the alert details", ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT, "test subcategory", 20001, 2, 1, today); if (alert_id > 0){ row = alert_id_table.addRow(); alert_id_table.setInt(1, row, alert_id); alert_id_table.setInt(2, row, user_id); alert_id_table.setInt(3, row, 0); // receiver type is person ret = Broadcast.alertChangeStatusAlert(alert_id_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.RECEIPT_READ); // read } OConsole.oprint("\n Script Finished\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, user_id, alert_id, alertStatus; String comments, user; Table alert_table; OConsole.oprint("\nSTART of ALERT_ChangeStatusAlert Script"); //Setup Receiver Table alert_table = Table.tableNew("ALERT_ChangeStatusAlert_TABLE"); alert_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_type", COL_TYPE_ENUM.COL_INT); alert_table.addRow(); //Change status of alert, using alert id form "alert_entries" table alert_id = 20010; user = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user); alert_table.setInt("receiver_id", 1, user_id); alert_table.setInt("receiver_type", 1, 0); //0=User alert_table.setInt("alert_id", 1, alert_id); comments = "Changing status to read"; //Comment for status change alertStatus = 2; //Change alert status and check if successful retval = Broadcast.alertChangeStatusAlert(alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.fromInt(alertStatus), comments); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Changed Alert Status"); OConsole.oprint("\nEnd of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to change alert status"); OConsole.oprint("\nEND of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table receiver_person_list; Table receiver_group_list; Table alert_id_table; Table alert_rec; Table alert_close_all; int today; int user_id; String user_name; int alert_id, alert_id2; int row; int ret; int group_id; OConsole.oprint("\n Script Started\n"); // table of receivers alert_rec = Table.tableNew("rec"); alert_rec.addCol("rec_id", COL_TYPE_ENUM.COL_INT); alert_rec.addCol("rec_type", COL_TYPE_ENUM.COL_INT); alert_rec.addCol("close_flag", COL_TYPE_ENUM.COL_INT); // table of alerts alert_id_table = Table.tableNew("alerts"); alert_id_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_id_table.addCol("rec_id", COL_TYPE_ENUM.COL_INT); alert_id_table.addCol("rec_type", COL_TYPE_ENUM.COL_INT); receiver_person_list = Broadcast.alertGetReceivers(); receiver_group_list = Broadcast.alertGetReceiverGroups(); row = alert_rec.addRow(); user_name = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user_name); alert_rec.setInt(1, row, user_id); alert_rec.setInt(2, row, 0); // person alert_rec.setInt(3, row, 1); // must close row = alert_rec.addRow(); group_id = receiver_group_list.getInt(1, 1); alert_rec.setInt(1, row, group_id); alert_rec.setInt(2, row, 1); // group alert_rec.setInt(3, row, 1); // must close today = OCalendar.today(); alert_id = Broadcast.alertCreateNewAlert(alert_rec, ALERT_PRIORITY_TYPES.ALERT_NORMAL, "these are the alert details", ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT, "test subcategory", 20001, 2, 1, today); if (alert_id > 0){ row = alert_id_table.addRow(); alert_id_table.setInt(1, row, alert_id); alert_id_table.setInt(2, row, user_id); alert_id_table.setInt(3, row, 0); // receiver type is person ret = Broadcast.alertChangeStatusAlert(alert_id_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.RECEIPT_READ, "changing status to read for me"); // read } alert_id2 = Broadcast.alertCreateNewAlert(alert_rec, ALERT_PRIORITY_TYPES.ALERT_HIGH, "these are the alert2 details", ALERT_SYSTEM_CATEGORY_TYPES.ALERT_AGREEMENT, "test subcategory", 20001, 2, 1, today); if (alert_id > 0 && alert_id2 > 0){ alert_close_all = Table.tableNew("close_all"); alert_close_all.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_close_all.addRow(); alert_close_all.addRow(); alert_close_all.setInt(1, 1, alert_id); alert_close_all.setInt(1, 2, alert_id2); ret = Broadcast.alertCloseForAllAlert(alert_close_all); } OConsole.oprint("\n Script Finished\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //this script gives examples of some of the functions available for publishing to a TIBCO Rendezvous (tm) network String subject = "myscript.test"; Table test_t = Table.tableNew(); int row = 1; test_t.addCols("I(id),S(String)"); test_t.addRow(); test_t.setRowValues(row, "1,(PUBLISH local)"); Services.publishLocal(test_t, subject); test_t.setRowValues(row, "2,(PUBLISH global)"); Services.publishGlobal(test_t, subject); // publish the first row of the table as an ECOM_SCOPE.EXTERNAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.EXTERNAL_MSG.toInt()); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishGlobalRV(test_t, subject); // add another row and publish it test_t.addRow(); row = 2; // publish the second row of the table as a ECOM_SCOPE.LOCAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 2)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.LOCAL_MSG.toInt()); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "3,(PUBLISH RV 2)"); Broadcast.tablePublishLocalRV(test_t, subject); test_t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //this script gives examples of some of the functions available for publishing to a TIBCO Rendezvous (tm) network String subject = "myscript.test"; Table test_t = Table.tableNew(); int row = 1; test_t.addCols("I(id),S(String)"); test_t.addRow(); test_t.setRowValues(row, "1,(PUBLISH local)"); Services.publishLocal(test_t, subject); test_t.setRowValues(row, "2,(PUBLISH global)"); Services.publishGlobal(test_t, subject); // publish the first row of the table as an ECOM_SCOPE.EXTERNAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.EXTERNAL_MSG.toInt(), row); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "2,(PUBLISH RV 1)"); Broadcast.tablePublishGlobalRV(test_t, subject, row); // add another row and publish it test_t.addRow(); row = 2; // publish the second row of the table as a ECOM_SCOPE.LOCAL_MSG test_t.setRowValues(row, "2,(PUBLISH RV 2)"); Broadcast.tablePublishRV(test_t, subject, ECOM_SCOPE.LOCAL_MSG.toInt(), row); // this will publish exactly the same as previous line, using a different function. // tables id value was changed, just to distinguish between the two publishes test_t.setRowValues(row, "3,(PUBLISH RV 2)"); Broadcast.tablePublishLocalRV(test_t, subject, row); test_t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, user_id, alert_id, alertStatus; String comments, user; Table alert_table; OConsole.oprint("\nSTART of ALERT_ChangeStatusAlert Script"); //Setup Receiver Table alert_table = Table.tableNew("ALERT_ChangeStatusAlert_TABLE"); alert_table.addCol("alert_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_id", COL_TYPE_ENUM.COL_INT); alert_table.addCol("receiver_type", COL_TYPE_ENUM.COL_INT); alert_table.addRow(); //Change status of alert, using alert id form "alert_entries" table alert_id = 20010; user = Ref.getUserName(); user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, user); alert_table.setInt("receiver_id", 1, user_id); alert_table.setInt("receiver_type", 1, 0); //0=User alert_table.setInt("alert_id", 1, alert_id); comments = "Changing status to read"; //Comment for status change alertStatus = 2; //Change alert status and check if successful retval = Broadcast.alertChangeStatusAlert(alert_table, ALERT_SYSTEM_RECEIPT_STATUS_TYPES.fromInt(alertStatus)); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessfully Changed Alert Status"); OConsole.oprint("\nEnd of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to change alert status"); OConsole.oprint("\nEND of SCRIPT\n"); if (Table.isTableValid(alert_table) == 1){ alert_table.destroy(); } Util.exitFail(); } } }
```

## Provenance

Embedded pages: `Broadcast.html`, `Broadcast_1.html`
