# GenericAction

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class GenericAction extends java.lang.Object`

No class-level description documented.

## Constructors

### `GenericAction`

```java
public GenericAction()
```

No description documented.

## Methods

### `addClassID`

```java
public static GENERIC_ACTION_CLASS_ERROR addClassID(java.lang.String dynamic_class_name, int dynamic_class_id) throws OException
```

This function registers a class dynamically with the GenericActionClass so that methods of this class can be added to the payload table of the generic action. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dynamic_class_name - Name of the class to be registered.
- dynamic_class_id - Id for the class to be registered with.

**Throws**
- OException

**AvsFunction:** GenericActionClass_AddClassID

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.actionArgtAddMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `removeClassID`

```java
public static GENERIC_ACTION_CLASS_ERROR removeClassID(java.lang.String dynamic_class_name, int dynamic_class_id) throws OException
```

This function unregisters a class dynamically with the GenericActionClass. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dynamic_class_name - Name of the class to be unregistered.
- dynamic_class_id - Id of the class

**Throws**
- OException

**AvsFunction:** GenericActionClass_RemoveClassID

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `createActionArgt`

```java
public static Table createActionArgt() throws OException
```

This function returns a table which is used to create arguments for generic actions. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** GenericActionClass_CreateActionArgt

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `addMethod`

```java
public static int addMethod( Table action_argt, GENERIC_ACTION_CLASS class_id, java.lang.String method_name, Table method_payload) throws OException
```

This function adds a new entry in the argt table if not present. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- action_argt - Table to which an entry needs to be added.
- class_id - Id of the class registered with the GenericActionClass.
- method_name - Name of the method.
- method_payload - Payload corresponding to the class and method.

**Throws**
- OException

**AvsFunction:** GenericActionClass_ActionArgtAddMethod

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `removeMethod`

```java
public static GENERIC_ACTION_CLASS_ERROR removeMethod( Table action_argt, GENERIC_ACTION_CLASS class_id, java.lang.String method_name) throws OException
```

This function removes an entry from the argt table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- action_argt - Table from which an entry needs to be deleted.
- class_id - Id of the class registered with the GenericActionClass.
- method_name - Name of the method.

**Throws**
- OException

**AvsFunction:** GenericActionClass_ActionArgtRemoveMethod

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `generateNextDynamicID`

```java
public static int generateNextDynamicID() throws OException
```

This function returns the next available lowest class id which can be used to register a new class. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** GenericActionClass_GenerateNextDynamicID

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `getMethodClassID`

```java
public static int getMethodClassID( Table action_argt, int method_num) throws OException
```

This function returns the class id for a particular method number. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- action_argt - Table to which an entry needs to be added.
- method_num - Method number whose ID is required.

**Throws**
- OException

**AvsFunction:** GenericActionClass_ActionArgtGetMethodClassID

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row, method_num; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); method_num = GenericAction.getMethodClassID(input_table, 0); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `getMethodName`

```java
public static java.lang.String getMethodName( Table action_argt, int method_num) throws OException
```

This function returns the method name for a particular method number. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- action_argt - Table to which an entry needs to be added.
- method_num - Method number whose name is required.

**Throws**
- OException

**AvsFunction:** GenericActionClass_ActionArgtGetMethodName

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = GenericAction.getMethodName(input_table, 0); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `getMethodPayload`

```java
public static Table getMethodPayload( Table action_argt, int method_num) throws OException
```

This function returns the payload table for a particular method number. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- action_argt - Table to which an entry needs to be added.
- method_num - Method number whose payload is required.

**Throws**
- OException

**AvsFunction:** GenericActionClass_ActionArgtGetMethodPayload

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, payload_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); payload_table = GenericAction.getMethodPayload(input_table, 0); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `getNextMethodByClassID`

```java
public static int getNextMethodByClassID( Table action_argt, int start_method_num, GENERIC_ACTION_CLASS class_id) throws OException
```

It returns the row number for the next matching class id in argt table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- action_argt - Table to which an entry needs to be added.
- start_method_num - Method number from where the search needs to be started.
- class_id - Class id that needs to be searched for.

**Throws**
- OException

**AvsFunction:** GenericActionClass_ActionArgtGetNextMethodByClassID

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, payload_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); payload_table = GenericAction.getMethodPayload(input_table, 0); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

## Source examples

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.actionArgtAddMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row, method_num; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); method_num = GenericAction.getMethodClassID(input_table, 0); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = GenericAction.getMethodName(input_table, 0); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, payload_table; int callback_type, callback_event, row; String s = null , name = null; Table propertiesTable = null; Table data_table = null; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION : widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION : callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0) { GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); payload_table = GenericAction.getMethodPayload(input_table, 0); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }
```

## Provenance

Embedded pages: `GenericAction.html`, `GenericAction_1.html`
