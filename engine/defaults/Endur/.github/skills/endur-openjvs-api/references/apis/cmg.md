# Cmg

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Cmg extends java.lang.Object`

CMG Object

## Constructors

### `Cmg`

```java
public Cmg()
```

No description documented.

## Methods

### `actionRequestSave`

```java
public static int actionRequestSave( Table table) throws OException
```

Validates and saves the table to the cmg_action_request table. PREREQUISITES: Argument table must be correctly formatted, use the actionRequestCreateTable function to create the argument table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call actionRequestCreateTable to create the argument table)

**Returns:** Successful / Failure

**Throws**
- OException - OException if function fails.

**AvsFunction:** Cmg_ActionRequest_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table arTable; arTable = Cmg.actionRequestCreateTable(); int row; row = arTable.addRow(); arTable.setInt("action_request_id", row, 20001); arTable.setInt("bus_obj_id", row, 20001); arTable.setString("tpm_defn", row, "test_one_tran_def_name"); arTable.setString("tpm_step_name", row, "test_two_step_name"); arTable.setInt("tpm_instance_id", row, -1); arTable.setInt("tpm_step_order", row, -1); arTable.setInt("cmg_action_type_id", row, 20001); arTable.setInt("wop_id", row, 20001); arTable.setInt("status_id", row, 20001); arTable.setInt("pollable_flag", row, 1); arTable.setInt("parent_tpm_instance_id", row, 1); arTable.setDateTimeByParts("earliest_time", row, 39953, 0); arTable.setDateTimeByParts("latest_time", row, 39953, 0); arTable.setInt("cmg_context_id", row, 20001); arTable.setInt("rules_xml_blob_id", row, 1); arTable.setInt("serialized_action_blob_id", row, 1); row = arTable.addRow(); arTable.setInt("action_request_id", row, 20002); arTable.setInt("bus_obj_id", row, 20001); arTable.setString("tpm_defn", row, "test_3_tran_def_name"); arTable.setString("tpm_step_name", row, "test_2_step_name"); arTable.setInt("tpm_instance_id", row, -1); arTable.setInt("tpm_step_order", row, -1); arTable.setInt("cmg_action_type_id", row, 20001); arTable.setInt("wop_id", row, 20001); arTable.setInt("status_id", row, 20001); arTable.setInt("pollable_flag", row, 1); arTable.setInt("parent_tpm_instance_id", row, 1); arTable.setDateTimeByParts("earliest_time", row, 39953, 0); arTable.setDateTimeByParts("latest_time", row, 39953, 0); arTable.setInt("cmg_context_id", row, 20001); arTable.setInt("rules_xml_blob_id", row, 1); arTable.setInt("serialized_action_blob_id", row, 1); //do save retval = Cmg.actionRequestSave(arTable); arTable.destroy(); OConsole.oprint(retval); } }

### `businessObjectSave`

```java
public static int businessObjectSave( Table table) throws OException
```

Saves table to the cmg_business_object table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call businessObjecttCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if save failed.

**AvsFunction:** Cmg_BusinessObject_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table boTable; boTable = Cmg.businessObjectCreateTable(); int row; row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, -1); boTable.setInt("delivery_id", row, -1); boTable.setInt("from_location_id", row, -1); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20003); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20004); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 1"); row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, 1); boTable.setInt("delivery_id", row, 30002); boTable.setInt("from_location_id", row, 30001); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20003); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20003); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 2"); row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, 1); boTable.setInt("delivery_id", row, 20001); boTable.setInt("from_location_id", row, 20006); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20004); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20002); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 3"); //do save retval = Cmg.workOrderProcessingSave(wopTable); retval = Cmg.actionRequestSave(arTable); retval = Cmg.businessObjectSave(boTable); retval = Cmg.businessObjectAuxSave(boaTable); retval = Cmg.rulesTemplateSave(rtTable); retval = Cmg.rulesHeaderSave(rhTable); retval = Cmg.contextSave(contextTable); retval = Cmg.workflowMappingSave(wmTable); retval = Cmg.handlerClassMappingSave(hcmTable); retval = Cmg.actionTypeSave(atTable); retval = Cmg.statusSave(sTable); retval = Cmg.listOfUserTablesSave(loutTable); retval = Cmg.wopAttachmentsSave(waTable); retval = Cmg.actionTypeMethodMappingSave(atmmTable); retval = Cmg.actionTypeMsgTypeMappingSave(atmtmTable); retval = Cmg.miscTypeSave(mtTable); retval = Cmg.blobsSave(blobsTable); boTable.destroy(); OConsole.oprint(retval); } }

### `businessObjectAuxSave`

```java
public static int businessObjectAuxSave( Table table) throws OException
```

Saves table to the cmg_business_object_aux database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call businessObjectAuxCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if save failed.

**AvsFunction:** Cmg_BusinessObjectAux_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table boaTable; boaTable = Cmg.businessObjectAuxCreateTable(); int row; row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20001); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20002); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20003); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); //do save retval = Cmg.businessObjectAuxSave(boaTable); boaTable.destroy(); OConsole.oprint(retval); } }

### `rulesTemplateSave`

```java
public static int rulesTemplateSave( Table table) throws OException
```

Saves and validates the table to the cmg_rules_template database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call RulesTemplateCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_FAILURE

**Throws**
- OException - OException if saves fails.

**AvsFunction:** Cmg_RulesTemplate_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtTable; rtTable = Cmg.rulesTemplateCreateTable(); int row; row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20001); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20002); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name2"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20003); rtTable.setInt("cmg_context_id", row, 20002); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name3"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20004); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name4"); rtTable.setInt("template_type_id", row, 20004); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); //do save retval = Cmg.rulesTemplateSave(rtTable); rtTable.destroy(); OConsole.oprint(retval); } }

### `rulesHeaderSave`

```java
public static int rulesHeaderSave( Table table) throws OException
```

Saves and validates the table to the cmg_rules_header database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call rulesHeaderCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_FAILURE

**Throws**
- OException - OException if save fails

**AvsFunction:** Cmg_RulesHeader_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rhTable; rhTable = Cmg.rulesHeaderCreateTable(); int row; row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20001); rhTable.setString("header_name", row, "t_name"); rhTable.setDateTimeByParts("eff_date", row, 39953, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20001); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20002); rhTable.setString("header_name", row, "t_name2"); rhTable.setDateTimeByParts("eff_date", row, 39953, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20002); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20003); rhTable.setString("header_name", row, "t_name3"); rhTable.setDateTimeByParts("eff_date", row, 39952, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20003); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20004); rhTable.setString("header_name", row, "t_name4"); rhTable.setDateTimeByParts("eff_date", row, 39952, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20004); //do save retval = Cmg.rulesHeaderSave(rhTable); rhTable.destroy(); OConsole.oprint(retval); } }

### `workflowMappingSave`

```java
public static int workflowMappingSave( Table table) throws OException
```

Saves and validates the table to the cmg_workflow_mapping database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call workflowMappingCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE.

**Throws**
- OException - OException if save fails.

**AvsFunction:** Cmg_WorkflowMapping_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table wmTable; wmTable = Cmg.workflowMappingCreateTable(); int row; row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20001); wmTable.setInt("cmg_action_type_id", row, 20001); wmTable.setInt("cmg_rule_header_id", row, 20001); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20002); wmTable.setInt("cmg_action_type_id", row, 20002); wmTable.setInt("cmg_rule_header_id", row, 20001); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20003); wmTable.setInt("cmg_action_type_id", row, 20003); wmTable.setInt("cmg_rule_header_id", row, 20002); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); //do save retval = Cmg.workflowMappingSave(wmTable); wmTable.destroy(); OConsole.oprint(retval); } }

### `handlerClassMappingSave`

```java
public static int handlerClassMappingSave( Table table) throws OException
```

Saves table to the cmg_handler_class_mapping database table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call handlerClassMappingRequestCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if save fails

**AvsFunction:** Cmg_HandlerClassMapping_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table wopTable; Table arTable; Table boTable; Table boaTable; Table rtTable; Table rhTable; Table contextTable; Table wmTable; Table hcmTable; Table atTable; Table sTable; Table loutTable; Table waTable; Table atmmTable; Table atmtmTable; Table mtTable; Table blobsTable; wopTable = Cmg.workOrderProcessingCreateTable(); arTable = Cmg.actionRequestCreateTable(); boTable = Cmg.businessObjectCreateTable(); boaTable = Cmg.businessObjectAuxCreateTable(); rtTable = Cmg.rulesTemplateCreateTable(); rhTable = Cmg.rulesHeaderCreateTable(); contextTable = Cmg.contextCreateTable(); wmTable = Cmg.workflowMappingCreateTable(); hcmTable = Cmg.handlerClassMappingCreateTable(); atTable = Cmg.actionTypeCreateTable(); sTable = Cmg.statusCreateTable(); loutTable = Cmg.listOfUserTablesCreateTable(); waTable = Cmg.wopAttachmentsCreateTable(); atmmTable = Cmg.actionTypeMethodMappingCreateTable(); atmtmTable = Cmg.actionTypeMsgTypeMappingCreateTable(); mtTable = Cmg.miscTypeCreateTable(); blobsTable = Cmg.blobsCreateTable(); //add data to tables here //do save retval = Cmg.workOrderProcessingSave(wopTable); retval = Cmg.actionRequestSave(arTable); retval = Cmg.businessObjectSave(boTable); retval = Cmg.businessObjectAuxSave(boaTable); retval = Cmg.rulesTemplateSave(rtTable); retval = Cmg.rulesHeaderSave(rhTable); retval = Cmg.contextSave(contextTable); retval = Cmg.workflowMappingSave(wmTable); retval = Cmg.handlerClassMappingSave(hcmTable); retval = Cmg.actionTypeSave(atTable); retval = Cmg.statusSave(sTable); retval = Cmg.listOfUserTablesSave(loutTable); retval = Cmg.wopAttachmentsSave(waTable); retval = Cmg.actionTypeMethodMappingSave(atmmTable); retval = Cmg.actionTypeMsgTypeMappingSave(atmtmTable); retval = Cmg.miscTypeSave(mtTable); retval = Cmg.blobsSave(blobsTable); wopTable.destroy(); arTable.destroy(); boTable.destroy(); boaTable.destroy(); rtTable.destroy(); rhTable.destroy(); contextTable.destroy(); wmTable.destroy(); hcmTable.destroy(); atTable.destroy(); sTable.destroy(); loutTable.destroy(); waTable.destroy(); atmmTable.destroy(); atmtmTable.destroy(); mtTable.destroy(); blobsTable.destroy(); OConsole.oprint(retval); } }

### `actionTypeSave`

```java
public static int actionTypeSave( Table table) throws OException
```

Saves and validates the table to the underlying database table - cmg_action_type. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call actionTypeCreateTable to create the argument table)

**Returns:** Successful or Failure.

**Throws**
- OException - OException if table was not valid or save error.

**AvsFunction:** Cmg_ActionType_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table atTable; atTable = Cmg.actionTypeCreateTable(); int row; row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20001); atTable.setString("cmg_action_name", row, "a_name"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20002); atTable.setString("cmg_action_name", row, "a_name1"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20003); atTable.setString("cmg_action_name", row, "a_name2"); atTable.setInt("non_workflow_based", row, 0); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20004); atTable.setString("cmg_action_name", row, "a_name3"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 0); atTable.setInt("needs_connex", row, 0); atTable.setInt("bus_obj_based", row, 0); atTable.setInt("needs_rules", row, 1); //do save retval = Cmg.actionTypeSave(atTable); atTable.destroy(); OConsole.oprint(retval); } }

### `statusSave`

```java
public static int statusSave( Table table) throws OException
```

Saves and validates the table to the cmg_status database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call statusCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if save fails.

**AvsFunction:** Cmg_Status_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table sTable; sTable = Cmg.statusCreateTable(); int row; row = tTable.addRow(); tTable.setInt("status_id", row, 20001); tTable.setString("status_name", row, "s2_name"); row = tTable.addRow(); tTable.setInt("status_id", row, 20002); tTable.setString("status_name", row, "s2_name1"); row = tTable.addRow(); tTable.setInt("status_id", row, 20003); tTable.setString("status_name", row, "s2_name2"); row = tTable.addRow(); tTable.setInt("status_id", row, 20004); tTable.setString("status_name", row, "s2_name3"); //do save retval = Cmg.statusSave(sTable); sTable.destroy(); OConsole.oprint(retval); } }

### `listOfUserTablesSave`

```java
public static int listOfUserTablesSave( Table table) throws OException
```

Saves and validates the argument table to the cmg_list_of_user_tables database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call listOfUserTablesCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if saves failes

**AvsFunction:** Cmg_ListOfUserTables_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table loutTable; loutTable = Cmg.listOfUserTablesCreateTable(); int row; row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t1"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t2"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t3"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t4"); //do save retval = Cmg.listOfUserTablesSave(loutTable); loutTable.destroy(); OConsole.oprint(retval); } }

### `wopAttachmentsSave`

```java
public static int wopAttachmentsSave( Table table) throws OException
```

Saves and validates the table to the cmg_wop_attachments database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call wopAttachmentsCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if save fails

**AvsFunction:** Cmg_WopAttachments_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table waTable; waTable = Cmg.wopAttachmentsCreateTable(); int row; row = waTable.addRow(); waTable.setInt("wop_id", row, 20001); waTable.setInt("wop_seq_num", row, 0); waTable.setInt("seq_num", row, 0); waTable.setInt("attachment_type_id", row, 20003); waTable.setString("attachment_ref", row, "ref_1"); waTable.setInt("optional_blob_id", row, -1); //do save retval = Cmg.wopAttachmentsSave(waTable); waTable.destroy(); OConsole.oprint(retval); } }

### `actionTypeMsgTypeMappingSave`

```java
public static int actionTypeMsgTypeMappingSave( Table table) throws OException
```

Saves table to the act_type_msg_type_map table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call actionTypeMsgTypeMappingCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if save failed

**AvsFunction:** Cmg_ActionTypeMsgTypeMapping_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table atmtmTable; atmtmTable = Cmg.actionTypeMsgTypeMappingCreateTable(); int row; row = atmtmTable.addRow(); atmtmTable.setInt("cmg_atmtm_id", row, 20001); atmtmTable.setInt("cmg_context_id", row, 20001); atmtmTable.setInt("cmg_action_type_id", row, 20001); atmtmTable.setString("msg_type", row, "type 1"); atmtmTable.setDateTimeByParts("eff_date", row, 39953, 0); atmtmTable.setDateTimeByParts("exp_date", row, 39953, 0); atmtmTable.setInt("data_category", row, 1); atmtmTable.setInt("data_direction", row, 1); atmtmTable.setInt("msg_completes_action", row, 1); atmtmTable.setInt("make_it_pollable", row, 1); atmtmTable.setInt("allow_rerun_after_success", row, 1); atmtmTable.setString("connex_method_name", row, ""); //do save retval = Cmg.actionTypeMsgTypeMappingSave(atmtmTable); atmtmTable.destroy(); OConsole.oprint(retval); } }

### `miscTypeSave`

```java
public static int miscTypeSave( Table table) throws OException
```

Saves the argument table to the cmg_misc_type database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call miscTypeCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if save fails

**AvsFunction:** Cmg_MiscType_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table mtTable; mtTable = Cmg.miscTypeCreateTable(); int row; row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20001); mtTable.setString("type_category", row, "MISC_1"); mtTable.setString("type_name", row, "t_name1"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20002); mtTable.setString("type_category", row, "MISC_2"); mtTable.setString("type_name", row, "t_name2"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20003); mtTable.setString("type_category", row, "MISC_3"); mtTable.setString("type_name", row, "t_name3"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20004); mtTable.setString("type_category", row, "MISC_4"); mtTable.setString("type_name", row, "t_name4"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); //do save retval = Cmg.miscTypeSave(mtTable); mtTable.destroy(); OConsole.oprint(retval); } }

### `blobsSave`

```java
public static int blobsSave( Table table) throws OException
```

Saves the table to the database cmg_blobs. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call blobsCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_FAILURE

**Throws**
- OException - OException if save failed

**AvsFunction:** Cmg_Blobs_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table blobsTable; blobsTable = Cmg.blobsCreateTable(); int row; row = blobsTable.addRow(); byte[] b = new byte[10]; blobsTable.setInt("cmg_blob_id", row, -1); blobsTable.setByteArray(blobsTable.getColNum("blob_content"), row, b); blobsTable.setInt("blob_type_id", row, 1); blobsTable.setInt("blob_content_type_id", row, 1); blobsTable.setInt("blob_length_byte", row, 10); blobsTable.setDateTimeByParts("eff_date", row, 39953, 0); blobsTable.setDateTimeByParts("exp_date", row, 39953, 0); blobsTable.setInt("modified_by_id", row, 1); blobsTable.setInt("usage_count", row, 1); //do save retval = Cmg.blobsSave(blobsTable); blobsTable.destroy(); OConsole.oprint(retval); } }

### `contextSave`

```java
public static int contextSave( Table table) throws OException
```

Saves the table to the cmg_context database table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call contextCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- OException - OException if save fails

**AvsFunction:** Cmg_Context_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table contextTable; wopTable = Cmg.workOrderProcessingCreateTable(); arTable = Cmg.actionRequestCreateTable(); boTable = Cmg.businessObjectCreateTable(); boaTable = Cmg.businessObjectAuxCreateTable(); rtTable = Cmg.rulesTemplateCreateTable(); rhTable = Cmg.rulesHeaderCreateTable(); contextTable = Cmg.contextCreateTable(); wmTable = Cmg.workflowMappingCreateTable(); hcmTable = Cmg.handlerClassMappingCreateTable(); atTable = Cmg.actionTypeCreateTable(); sTable = Cmg.statusCreateTable(); loutTable = Cmg.listOfUserTablesCreateTable(); waTable = Cmg.wopAttachmentsCreateTable(); atmmTable = Cmg.actionTypeMethodMappingCreateTable(); atmtmTable = Cmg.actionTypeMsgTypeMappingCreateTable(); mtTable = Cmg.miscTypeCreateTable(); blobsTable = Cmg.blobsCreateTable(); int row; row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20001); contextTable.setString("context_name", row, "c_name"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20002); contextTable.setString("context_name", row, "c_name1"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20003); contextTable.setString("context_name", row, "c_name2"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20004); contextTable.setString("context_name", row, "c_name3"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); //do save retval = Cmg.contextSave(contextTable); contextTable.destroy(); OConsole.oprint(retval); } }

### `workOrderProcessingSave`

```java
public static int workOrderProcessingSave( Table table) throws OException
```

Saves and validates the table to the cmg_work_order_processing database table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - argument table that will be saved by the method (call wordOrderProcessingCreateTable to create the argument table)

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE.

**Throws**
- OException - OException if save fails.

**AvsFunction:** Cmg_WorkOrderProcessing_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table wopTable; wopTable = Cmg.workOrderProcessingCreateTable(); int row; row = wopTable.addRow(); wopTable.setInt("wop_id", row, 20001); wopTable.setInt("seq_num", row, 0); wopTable.setInt("input_blob_id", row, -1); wopTable.setInt("output_blob_id", row, -1); wopTable.setInt("status_id", row, 20001); wopTable.setString("result_cd", row, "result_cd"); wopTable.setString("result_msg", row, "message here"); wopTable.setInt("active_flag", row, 1); wopTable.setInt("pollable_flag", row, 1); wopTable.setInt("signallable_flag", row, 1); wopTable.setInt("needs_manual_intervention", row, 1); wopTable.setInt("pause_flag", row, 1); wopTable.setInt("nbr_of_tries", row, 1); wopTable.setInt("max_nbr_of_retrys", row, 5); wopTable.setDateTimeByParts("earliest_time", row, 39953, 0); wopTable.setDateTimeByParts("latest_time", row, 39953, 20); wopTable.setInt("cmg_action_type_id", row, 20001); wopTable.setString("message_id", row, "my message"); wopTable.setInt("serialized_action_blob_id", row, 1); wopTable.setInt("cmg_context_id", row, 20001); wopTable.setInt("has_attachments", row, 1); wopTable.setInt("non_workflow_based", row, 1); wopTable.setInt("prior_wop_id", row, 1); wopTable.setInt("currently_being_processed", row, 0); wopTable.setInt("priority_value", row, 1); wopTable.setInt("version_number", row, 0); //do save retval = Cmg.workOrderProcessingSave(wopTable); wopTable.destroy(); OConsole.oprint(retval); } }

### `actionRequestCreateTable`

```java
public static Table actionRequestCreateTable() throws OException
```

Creates a table the columns and types needed to save to the cmg_action_request table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** On success return a table with the action request columns and types.

**Throws**
- OException

**AvsFunction:** Cmg_ActionRequest_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table arTable; arTable = Cmg.actionRequestCreateTable(); int row; row = arTable.addRow(); arTable.setInt("action_request_id", row, 20001); arTable.setInt("bus_obj_id", row, 20001); arTable.setString("tpm_defn", row, "test_one_tran_def_name"); arTable.setString("tpm_step_name", row, "test_two_step_name"); arTable.setInt("tpm_instance_id", row, -1); arTable.setInt("tpm_step_order", row, -1); arTable.setInt("cmg_action_type_id", row, 20001); arTable.setInt("wop_id", row, 20001); arTable.setInt("status_id", row, 20001); arTable.setInt("pollable_flag", row, 1); arTable.setInt("parent_tpm_instance_id", row, 1); arTable.setDateTimeByParts("earliest_time", row, 39953, 0); arTable.setDateTimeByParts("latest_time", row, 39953, 0); arTable.setInt("cmg_context_id", row, 20001); arTable.setInt("rules_xml_blob_id", row, 1); arTable.setInt("serialized_action_blob_id", row, 1); row = arTable.addRow(); arTable.setInt("action_request_id", row, 20002); arTable.setInt("bus_obj_id", row, 20001); arTable.setString("tpm_defn", row, "test_3_tran_def_name"); arTable.setString("tpm_step_name", row, "test_2_step_name"); arTable.setInt("tpm_instance_id", row, -1); arTable.setInt("tpm_step_order", row, -1); arTable.setInt("cmg_action_type_id", row, 20001); arTable.setInt("wop_id", row, 20001); arTable.setInt("status_id", row, 20001); arTable.setInt("pollable_flag", row, 1); arTable.setInt("parent_tpm_instance_id", row, 1); arTable.setDateTimeByParts("earliest_time", row, 39953, 0); arTable.setDateTimeByParts("latest_time", row, 39953, 0); arTable.setInt("cmg_context_id", row, 20001); arTable.setInt("rules_xml_blob_id", row, 1); arTable.setInt("serialized_action_blob_id", row, 1); //do save retval = Cmg.actionRequestSave(arTable); arTable.destroy(); OConsole.oprint(retval); } }

### `businessObjectCreateTable`

```java
public static Table businessObjectCreateTable() throws OException
```

Creates a table with the same table structure as the cmg_business_object databse table, which can be used to save to the database. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the same structure as the cmg_business_object table.

**Throws**
- OException

**AvsFunction:** Cmg_BusinessObject_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table boTable; boTable = Cmg.businessObjectCreateTable(); int row; row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, -1); boTable.setInt("delivery_id", row, -1); boTable.setInt("from_location_id", row, -1); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20003); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20004); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 1"); row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, 1); boTable.setInt("delivery_id", row, 30002); boTable.setInt("from_location_id", row, 30001); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20003); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20003); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 2"); row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, 1); boTable.setInt("delivery_id", row, 20001); boTable.setInt("from_location_id", row, 20006); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20004); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20002); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 3"); //do save retval = Cmg.workOrderProcessingSave(wopTable); retval = Cmg.actionRequestSave(arTable); retval = Cmg.businessObjectSave(boTable); retval = Cmg.businessObjectAuxSave(boaTable); retval = Cmg.rulesTemplateSave(rtTable); retval = Cmg.rulesHeaderSave(rhTable); retval = Cmg.contextSave(contextTable); retval = Cmg.workflowMappingSave(wmTable); retval = Cmg.handlerClassMappingSave(hcmTable); retval = Cmg.actionTypeSave(atTable); retval = Cmg.statusSave(sTable); retval = Cmg.listOfUserTablesSave(loutTable); retval = Cmg.wopAttachmentsSave(waTable); retval = Cmg.actionTypeMethodMappingSave(atmmTable); retval = Cmg.actionTypeMsgTypeMappingSave(atmtmTable); retval = Cmg.miscTypeSave(mtTable); retval = Cmg.blobsSave(blobsTable); boTable.destroy(); OConsole.oprint(retval); } }

### `businessObjectAuxCreateTable`

```java
public static Table businessObjectAuxCreateTable() throws OException
```

Creates a table with the same table structure as cmg_busines_object_aux database table, which can be used to save to the database. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the same table structure as cmg_business_object_aux table.

**Throws**
- OException

**AvsFunction:** Cmg_BusinessObjectAux_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table boaTable; boaTable = Cmg.businessObjectAuxCreateTable(); int row; row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20001); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20002); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20003); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); //do save retval = Cmg.businessObjectAuxSave(boaTable); boaTable.destroy(); OConsole.oprint(retval); } }

### `rulesTemplateCreateTable`

```java
public static Table rulesTemplateCreateTable() throws OException
```

Creates a table with the column name and type of cmg_rules_template, which can be used to save to the database table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the column name and type of cmg_rules_template

**Throws**
- OException

**AvsFunction:** Cmg_RulesTemplate_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtTable; rtTable = Cmg.rulesTemplateCreateTable(); int row; row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20001); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20002); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name2"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20003); rtTable.setInt("cmg_context_id", row, 20002); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name3"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20004); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name4"); rtTable.setInt("template_type_id", row, 20004); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); //do save retval = Cmg.rulesTemplateSave(rtTable); rtTable.destroy(); OConsole.oprint(retval); } }

### `rulesHeaderCreateTable`

```java
public static Table rulesHeaderCreateTable() throws OException
```

Creates a table with the column and type of cmg_rules_header database table, which can be used to save to the table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns the table with the same column and types as the cmg_rules_header.

**Throws**
- OException

**AvsFunction:** Cmg_RulesHeader_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rhTable; rhTable = Cmg.rulesHeaderCreateTable(); int row; row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20001); rhTable.setString("header_name", row, "t_name"); rhTable.setDateTimeByParts("eff_date", row, 39953, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20001); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20002); rhTable.setString("header_name", row, "t_name2"); rhTable.setDateTimeByParts("eff_date", row, 39953, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20002); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20003); rhTable.setString("header_name", row, "t_name3"); rhTable.setDateTimeByParts("eff_date", row, 39952, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20003); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20004); rhTable.setString("header_name", row, "t_name4"); rhTable.setDateTimeByParts("eff_date", row, 39952, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20004); //do save retval = Cmg.rulesHeaderSave(rhTable); rhTable.destroy(); OConsole.oprint(retval); } }

### `contextCreateTable`

```java
public static Table contextCreateTable() throws OException
```

Creates a table with the same table structure as cmg_context database table, which can be used to save to the database. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the same table structure as cmg_context.

**Throws**
- OException

**AvsFunction:** Cmg_Context_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table contextTable; wopTable = Cmg.workOrderProcessingCreateTable(); arTable = Cmg.actionRequestCreateTable(); boTable = Cmg.businessObjectCreateTable(); boaTable = Cmg.businessObjectAuxCreateTable(); rtTable = Cmg.rulesTemplateCreateTable(); rhTable = Cmg.rulesHeaderCreateTable(); contextTable = Cmg.contextCreateTable(); wmTable = Cmg.workflowMappingCreateTable(); hcmTable = Cmg.handlerClassMappingCreateTable(); atTable = Cmg.actionTypeCreateTable(); sTable = Cmg.statusCreateTable(); loutTable = Cmg.listOfUserTablesCreateTable(); waTable = Cmg.wopAttachmentsCreateTable(); atmmTable = Cmg.actionTypeMethodMappingCreateTable(); atmtmTable = Cmg.actionTypeMsgTypeMappingCreateTable(); mtTable = Cmg.miscTypeCreateTable(); blobsTable = Cmg.blobsCreateTable(); int row; row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20001); contextTable.setString("context_name", row, "c_name"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20002); contextTable.setString("context_name", row, "c_name1"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20003); contextTable.setString("context_name", row, "c_name2"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20004); contextTable.setString("context_name", row, "c_name3"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); //do save retval = Cmg.contextSave(contextTable); contextTable.destroy(); OConsole.oprint(retval); } }

### `workflowMappingCreateTable`

```java
public static Table workflowMappingCreateTable() throws OException
```

This method creates a table that is passed as the argument for workflowMappingSave(). MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** returns a table formatted with the columns and types for workflow mapping to be saved.

**Throws**
- OException

**AvsFunction:** Cmg_WorkflowMapping_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table wmTable; wmTable = Cmg.workflowMappingCreateTable(); int row; row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20001); wmTable.setInt("cmg_action_type_id", row, 20001); wmTable.setInt("cmg_rule_header_id", row, 20001); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20002); wmTable.setInt("cmg_action_type_id", row, 20002); wmTable.setInt("cmg_rule_header_id", row, 20001); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20003); wmTable.setInt("cmg_action_type_id", row, 20003); wmTable.setInt("cmg_rule_header_id", row, 20002); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); //do save retval = Cmg.workflowMappingSave(wmTable); wmTable.destroy(); OConsole.oprint(retval); } }

### `handlerClassMappingCreateTable`

```java
public static Table handlerClassMappingCreateTable() throws OException
```

Creates a table with the same table struture as the cmg_handler_class_mapping database table, which can be used to save to the database. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the same struture as the cmg_handler_class_mapping database tabe.

**Throws**
- OException

**AvsFunction:** Cmg_HandlerClassMapping_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table hcmTable; hcmTable = Cmg.handlerClassMappingCreateTable(); int row; row = hcmTable.addRow(); hcmTable.setInt("cmg_hcm_id", row, -1); hcmTable.setInt("cmg_context_id", row, 20001); hcmTable.setInt("cmg_action_type_id", row, 20001); hcmTable.setString("class_name", row, "class0"); hcmTable.setString("default_class_name", row, "d_class0"); hcmTable.setDateTimeByParts("eff_date", row, 39953, 0); hcmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = hcmTable.addRow(); hcmTable.setInt("cmg_hcm_id", row, -1); hcmTable.setInt("cmg_context_id", row, 20004); hcmTable.setInt("cmg_action_type_id", row, 20001); hcmTable.setString("class_name", row, "class1"); hcmTable.setString("default_class_name", row, "d_class1"); hcmTable.setDateTimeByParts("eff_date", row, 39953, 0); hcmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = hcmTable.addRow(); hcmTable.setInt("cmg_hcm_id", row, -1); hcmTable.setInt("cmg_context_id", row, 20002); hcmTable.setInt("cmg_action_type_id", row, 20002); hcmTable.setString("class_name", row, "class2"); hcmTable.setString("default_class_name", row, "d_class2"); hcmTable.setDateTimeByParts("eff_date", row, 39953, 0); hcmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = hcmTable.addRow(); hcmTable.setInt("cmg_hcm_id", row, -1); hcmTable.setInt("cmg_context_id", row, 20001); hcmTable.setInt("cmg_action_type_id", row, 20001); hcmTable.setString("class_name", row, "class3"); hcmTable.setString("default_class_name", row, "d_class3"); hcmTable.setDateTimeByParts("eff_date", row, 39953, 0); hcmTable.setDateTimeByParts("exp_date", row, 39953, 0); //do save retval = Cmg.handlerClassMappingSave(hcmTable); contextTable.destroy(); OConsole.oprint(retval); } }

### `actionTypeCreateTable`

```java
public static Table actionTypeCreateTable() throws OException
```

Creates a table with the same table structure as cmg_action_type database table, which can be used to save to the database. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns the table with the same structure as cmg_action_type.

**Throws**
- OException

**AvsFunction:** Cmg_ActionType_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table atTable; atTable = Cmg.actionTypeCreateTable(); int row; row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20001); atTable.setString("cmg_action_name", row, "a_name"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20002); atTable.setString("cmg_action_name", row, "a_name1"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20003); atTable.setString("cmg_action_name", row, "a_name2"); atTable.setInt("non_workflow_based", row, 0); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20004); atTable.setString("cmg_action_name", row, "a_name3"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 0); atTable.setInt("needs_connex", row, 0); atTable.setInt("bus_obj_based", row, 0); atTable.setInt("needs_rules", row, 1); //do save retval = Cmg.actionTypeSave(atTable); atTable.destroy(); OConsole.oprint(retval); } }

### `statusCreateTable`

```java
public static Table statusCreateTable() throws OException
```

Creates a table with the columns and type in the cmg_status database table. This table can be used as the argument to save to the cmg_status table. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Return a table with the column and types that are the same as the cmg_status table.

**Throws**
- OException

**AvsFunction:** Cmg_Status_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table sTable; sTable = Cmg.statusCreateTable(); int row; row = tTable.addRow(); tTable.setInt("status_id", row, 20001); tTable.setString("status_name", row, "s2_name"); row = tTable.addRow(); tTable.setInt("status_id", row, 20002); tTable.setString("status_name", row, "s2_name1"); row = tTable.addRow(); tTable.setInt("status_id", row, 20003); tTable.setString("status_name", row, "s2_name2"); row = tTable.addRow(); tTable.setInt("status_id", row, 20004); tTable.setString("status_name", row, "s2_name3"); //do save retval = Cmg.statusSave(sTable); sTable.destroy(); OConsole.oprint(retval); } }

### `listOfUserTablesCreateTable`

```java
public static Table listOfUserTablesCreateTable() throws OException
```

Creates a table with the same column names and types as cmg_list_of_user_tables. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the columns and types in cmg_list_of_user_tables.

**Throws**
- OException

**AvsFunction:** Cmg_ListOfUserTables_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table loutTable; loutTable = Cmg.listOfUserTablesCreateTable(); int row; row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t1"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t2"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t3"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t4"); //do save retval = Cmg.listOfUserTablesSave(loutTable); loutTable.destroy(); OConsole.oprint(retval); } }

### `wopAttachmentsCreateTable`

```java
public static Table wopAttachmentsCreateTable() throws OException
```

Creates a table with the columns needed to save using the wopAttachmentSave method. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** A table that can be used as an argument to wopAttachmentsSave

**Throws**
- OException

**AvsFunction:** Cmg_WopAttachments_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table waTable; waTable = Cmg.wopAttachmentsCreateTable(); int row; row = waTable.addRow(); waTable.setInt("wop_id", row, 20001); waTable.setInt("wop_seq_num", row, 0); waTable.setInt("seq_num", row, 0); waTable.setInt("attachment_type_id", row, 20003); waTable.setString("attachment_ref", row, "ref_1"); waTable.setInt("optional_blob_id", row, -1); //do save retval = Cmg.wopAttachmentsSave(waTable); waTable.destroy(); OConsole.oprint(retval); } }

### `actionTypeMsgTypeMappingCreateTable`

```java
public static Table actionTypeMsgTypeMappingCreateTable() throws OException
```

Creates a table with the same table structure as cmg_act_type_msg_type_map database table, which can be used to save to the database. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the same structure as cmg_act_type_msg_type_map

**Throws**
- OException

**AvsFunction:** Cmg_ActionTypeMsgTypeMapping_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table atmtmTable; atmtmTable = Cmg.actionTypeMsgTypeMappingCreateTable(); int row; row = atmtmTable.addRow(); atmtmTable.setInt("cmg_atmtm_id", row, 20001); atmtmTable.setInt("cmg_context_id", row, 20001); atmtmTable.setInt("cmg_action_type_id", row, 20001); atmtmTable.setString("msg_type", row, "type 1"); atmtmTable.setDateTimeByParts("eff_date", row, 39953, 0); atmtmTable.setDateTimeByParts("exp_date", row, 39953, 0); atmtmTable.setInt("data_category", row, 1); atmtmTable.setInt("data_direction", row, 1); atmtmTable.setInt("msg_completes_action", row, 1); atmtmTable.setInt("make_it_pollable", row, 1); atmtmTable.setInt("allow_rerun_after_success", row, 1); atmtmTable.setString("connex_method_name", row, ""); //do save retval = Cmg.actionTypeMsgTypeMappingSave(atmtmTable); atmtmTable.destroy(); OConsole.oprint(retval); } }

### `miscTypeCreateTable`

```java
public static Table miscTypeCreateTable() throws OException
```

Creates a table with the same columns and type as the cms_misc_type database table, which can be used to save to the database. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the columns and type of cmg_misc_type..

**Throws**
- OException

**AvsFunction:** Cmg_MiscType_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table mtTable; mtTable = Cmg.miscTypeCreateTable(); int row; row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20001); mtTable.setString("type_category", row, "MISC_1"); mtTable.setString("type_name", row, "t_name1"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20002); mtTable.setString("type_category", row, "MISC_2"); mtTable.setString("type_name", row, "t_name2"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20003); mtTable.setString("type_category", row, "MISC_3"); mtTable.setString("type_name", row, "t_name3"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20004); mtTable.setString("type_category", row, "MISC_4"); mtTable.setString("type_name", row, "t_name4"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); //do save retval = Cmg.miscTypeSave(mtTable); mtTable.destroy(); OConsole.oprint(retval); } }

### `blobsCreateTable`

```java
public static Table blobsCreateTable() throws OException
```

Creates a table with the same table structure as the cmg_blobs database table, which can be used for saving. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns a table with the same table structures as the cmg_blobs table.

**Throws**
- OException

**AvsFunction:** Cmg_Blobs_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table blobsTable; blobsTable = Cmg.blobsCreateTable(); int row; row = blobsTable.addRow(); byte[] b = new byte[10]; blobsTable.setInt("cmg_blob_id", row, -1); blobsTable.setByteArray(blobsTable.getColNum("blob_content"), row, b); blobsTable.setInt("blob_type_id", row, 1); blobsTable.setInt("blob_content_type_id", row, 1); blobsTable.setInt("blob_length_byte", row, 10); blobsTable.setDateTimeByParts("eff_date", row, 39953, 0); blobsTable.setDateTimeByParts("exp_date", row, 39953, 0); blobsTable.setInt("modified_by_id", row, 1); blobsTable.setInt("usage_count", row, 1); //do save retval = Cmg.blobsSave(blobsTable); blobsTable.destroy(); OConsole.oprint(retval); } }

### `workOrderProcessingCreateTable`

```java
public static Table workOrderProcessingCreateTable() throws OException
```

Creates all the column with type for the work order processing table which can be used to save data into the cmg_work_order_processing table. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: The table created by this function is used as the argument for workOrderProcessingSave.

**Returns:** On success it creates a table with all the columns used to save into the cmg_work_order_processing table. On failure returns NULL.

**Throws**
- OException

**AvsFunction:** Cmg_WorkOrderProcessing_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table wopTable; wopTable = Cmg.workOrderProcessingCreateTable(); int row; row = wopTable.addRow(); wopTable.setInt("wop_id", row, 20001); wopTable.setInt("seq_num", row, 0); wopTable.setInt("input_blob_id", row, -1); wopTable.setInt("output_blob_id", row, -1); wopTable.setInt("status_id", row, 20001); wopTable.setString("result_cd", row, "result_cd"); wopTable.setString("result_msg", row, "message here"); wopTable.setInt("active_flag", row, 1); wopTable.setInt("pollable_flag", row, 1); wopTable.setInt("signallable_flag", row, 1); wopTable.setInt("needs_manual_intervention", row, 1); wopTable.setInt("pause_flag", row, 1); wopTable.setInt("nbr_of_tries", row, 1); wopTable.setInt("max_nbr_of_retrys", row, 5); wopTable.setDateTimeByParts("earliest_time", row, 39953, 0); wopTable.setDateTimeByParts("latest_time", row, 39953, 20); wopTable.setInt("cmg_action_type_id", row, 20001); wopTable.setString("message_id", row, "my message"); wopTable.setInt("serialized_action_blob_id", row, 1); wopTable.setInt("cmg_context_id", row, 20001); wopTable.setInt("has_attachments", row, 1); wopTable.setInt("non_workflow_based", row, 1); wopTable.setInt("prior_wop_id", row, 1); wopTable.setInt("currently_being_processed", row, 0); wopTable.setInt("priority_value", row, 1); wopTable.setInt("version_number", row, 0); //do save retval = Cmg.workOrderProcessingSave(wopTable); wopTable.destroy(); OConsole.oprint(retval); } }

### `cboWopAssocSave`

```java
public static int cboWopAssocSave( Table table) throws OException
```

Validates and saves the data table to the cmg_cbo_wop_assoc database table. PREREQUISITES: Table must have the valid column names and type. Use the Cmg.cboWopAssocCreateTable function to ensure compatibility ASSOCIATED_GUI_PROCESS: N/A MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: N/A SPECIFIC_CONTEXT: N/A

**Parameters**
- table - The data table that contains the records that will be saved to the cmg_cbo_wop_assoc database table.

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_FAILURE

**Throws**
- OException - OException if validation fails or database execution failure.

**AvsFunction:** Cmg_CboWopAssoc_Save

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table cboTable; cboTable = Cmg.cboWopAssocCreateTable(); int row = cboAssocTable.addRow(); cboAssocTable.setInt("wop_id", row, 1000); cboAssocTable.setInt("wop_seq_num", row, 1); cboAssocTable.setInt("bus_obj_id", row, 1000); //do save retval = Cmg.cboWopAssocSave(wopTable); cboTable .destroy(); OConsole.oprint(retval); } }

### `cboWopAssocCreateTable`

```java
public static Table cboWopAssocCreateTable() throws OException
```

Creates a data table that can be used to save to the cmg_cbo_wop_assoc database table. All columns and types are created in this function. PREREQUISITES: N/A ASSOCIATED_GUI_PROCESS: N/A MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: N/A SPECIFIC_CONTEXT: N/A

**Returns:** A table with all the columns and datatypes needed to save to the cmg_cbo_wop_assoc table

**Throws**
- OException - OException if table creation fails

**AvsFunction:** Cmg_CboWopAssoc_CreateTable

**Example:** package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table cboTable; cboTable = Cmg.cboWopAssocCreateTable(); int row = cboAssocTable.addRow(); cboAssocTable.setInt("wop_id", row, 1000); cboAssocTable.setInt("wop_seq_num", row, 1); cboAssocTable.setInt("bus_obj_id", row, 1000); //do save retval = Cmg.cboWopAssocSave(wopTable); cboTable .destroy(); OConsole.oprint(retval); } }

## Source examples

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table arTable; arTable = Cmg.actionRequestCreateTable(); int row; row = arTable.addRow(); arTable.setInt("action_request_id", row, 20001); arTable.setInt("bus_obj_id", row, 20001); arTable.setString("tpm_defn", row, "test_one_tran_def_name"); arTable.setString("tpm_step_name", row, "test_two_step_name"); arTable.setInt("tpm_instance_id", row, -1); arTable.setInt("tpm_step_order", row, -1); arTable.setInt("cmg_action_type_id", row, 20001); arTable.setInt("wop_id", row, 20001); arTable.setInt("status_id", row, 20001); arTable.setInt("pollable_flag", row, 1); arTable.setInt("parent_tpm_instance_id", row, 1); arTable.setDateTimeByParts("earliest_time", row, 39953, 0); arTable.setDateTimeByParts("latest_time", row, 39953, 0); arTable.setInt("cmg_context_id", row, 20001); arTable.setInt("rules_xml_blob_id", row, 1); arTable.setInt("serialized_action_blob_id", row, 1); row = arTable.addRow(); arTable.setInt("action_request_id", row, 20002); arTable.setInt("bus_obj_id", row, 20001); arTable.setString("tpm_defn", row, "test_3_tran_def_name"); arTable.setString("tpm_step_name", row, "test_2_step_name"); arTable.setInt("tpm_instance_id", row, -1); arTable.setInt("tpm_step_order", row, -1); arTable.setInt("cmg_action_type_id", row, 20001); arTable.setInt("wop_id", row, 20001); arTable.setInt("status_id", row, 20001); arTable.setInt("pollable_flag", row, 1); arTable.setInt("parent_tpm_instance_id", row, 1); arTable.setDateTimeByParts("earliest_time", row, 39953, 0); arTable.setDateTimeByParts("latest_time", row, 39953, 0); arTable.setInt("cmg_context_id", row, 20001); arTable.setInt("rules_xml_blob_id", row, 1); arTable.setInt("serialized_action_blob_id", row, 1); //do save retval = Cmg.actionRequestSave(arTable); arTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table boTable; boTable = Cmg.businessObjectCreateTable(); int row; row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, -1); boTable.setInt("delivery_id", row, -1); boTable.setInt("from_location_id", row, -1); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20003); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20004); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 1"); row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, 1); boTable.setInt("delivery_id", row, 30002); boTable.setInt("from_location_id", row, 30001); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20003); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20003); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 2"); row = boTable.addRow(); boTable.setInt("bus_obj_id", row, -1); boTable.setInt("nom_group_id", row, 1); boTable.setInt("delivery_id", row, 20001); boTable.setInt("from_location_id", row, 20006); boTable.setInt("to_location_id", row, -1); boTable.setInt("location_type_id", row, 20004); boTable.setDateTimeByParts("loc_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("loc_stop_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_start_date_time", row, 39953, 0); boTable.setDateTimeByParts("gmt_stop_date_time", row, 39953, 0); boTable.setDouble("bus_obj_price", row, 39953.39953); boTable.setInt("buy_sell", row, 1); boTable.setInt("volume_type_id", row, 8); boTable.setInt("internal_party_id", row, -1); boTable.setInt("external_party_id", row, -1); boTable.setInt("tran_num", row, 0); boTable.setInt("param_seq_num", row, 0); boTable.setString("bus_obj_unit", row, "MMBTU"); boTable.setString("shipper_code", row, "code1"); boTable.setString("bus_obj_contract", row, "contract1"); boTable.setDateTimeByParts("eff_date", row, 39953, 0); boTable.setDateTimeByParts("exp_date", row, 39953, 0); boTable.setInt("use_aux_table", row, 1); boTable.setInt("bus_obj_type_id", row, 20002); boTable.setInt("active_flag", row, 1); boTable.setString("bus_obj_name", row, "name 3"); //do save retval = Cmg.workOrderProcessingSave(wopTable); retval = Cmg.actionRequestSave(arTable); retval = Cmg.businessObjectSave(boTable); retval = Cmg.businessObjectAuxSave(boaTable); retval = Cmg.rulesTemplateSave(rtTable); retval = Cmg.rulesHeaderSave(rhTable); retval = Cmg.contextSave(contextTable); retval = Cmg.workflowMappingSave(wmTable); retval = Cmg.handlerClassMappingSave(hcmTable); retval = Cmg.actionTypeSave(atTable); retval = Cmg.statusSave(sTable); retval = Cmg.listOfUserTablesSave(loutTable); retval = Cmg.wopAttachmentsSave(waTable); retval = Cmg.actionTypeMethodMappingSave(atmmTable); retval = Cmg.actionTypeMsgTypeMappingSave(atmtmTable); retval = Cmg.miscTypeSave(mtTable); retval = Cmg.blobsSave(blobsTable); boTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table boaTable; boaTable = Cmg.businessObjectAuxCreateTable(); int row; row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20001); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20002); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); row = boaTable.addRow(); boaTable.setInt("bus_obj_id", row, 20003); boaTable.setString("bus_obj_tag", row, "t_tag"); boaTable.setString("bus_obj_value", row, "v_value"); boaTable.setInt("active_flag", row, 1); //do save retval = Cmg.businessObjectAuxSave(boaTable); boaTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rtTable; rtTable = Cmg.rulesTemplateCreateTable(); int row; row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20001); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20002); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name2"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20003); rtTable.setInt("cmg_context_id", row, 20002); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name3"); rtTable.setInt("template_type_id", row, 20003); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); row = rtTable.addRow(); rtTable.setInt("cmg_rules_template_id", row, 20004); rtTable.setInt("cmg_context_id", row, 20001); rtTable.setInt("bus_obj_id", row, -1); rtTable.setString("template_name", row, "t_name4"); rtTable.setInt("template_type_id", row, 20004); rtTable.setDateTimeByParts("eff_date", row, 39900, 0); rtTable.setDateTimeByParts("exp_date", row, 39953, 0); rtTable.setInt("template_xml_blob_id", row, -1); //do save retval = Cmg.rulesTemplateSave(rtTable); rtTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table rhTable; rhTable = Cmg.rulesHeaderCreateTable(); int row; row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20001); rhTable.setString("header_name", row, "t_name"); rhTable.setDateTimeByParts("eff_date", row, 39953, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20001); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20002); rhTable.setString("header_name", row, "t_name2"); rhTable.setDateTimeByParts("eff_date", row, 39953, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20002); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20003); rhTable.setString("header_name", row, "t_name3"); rhTable.setDateTimeByParts("eff_date", row, 39952, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20003); row = rhTable.addRow(); rhTable.setInt("cmg_rules_header_id", row, 20004); rhTable.setString("header_name", row, "t_name4"); rhTable.setDateTimeByParts("eff_date", row, 39952, 0); rhTable.setDateTimeByParts("exp_date", row, 39953, 0); rhTable.setInt("data_instance_xml_blob_id", row, -1); rhTable.setInt("template_id", row, 20004); //do save retval = Cmg.rulesHeaderSave(rhTable); rhTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table wmTable; wmTable = Cmg.workflowMappingCreateTable(); int row; row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20001); wmTable.setInt("cmg_action_type_id", row, 20001); wmTable.setInt("cmg_rule_header_id", row, 20001); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20002); wmTable.setInt("cmg_action_type_id", row, 20002); wmTable.setInt("cmg_rule_header_id", row, 20001); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = wmTable.addRow(); wmTable.setInt("cmg_wfm_id", row, -1); wmTable.setInt("cmg_context_id", row, 20003); wmTable.setInt("cmg_action_type_id", row, 20003); wmTable.setInt("cmg_rule_header_id", row, 20002); wmTable.setDateTimeByParts("eff_date", row, 39953, 0); wmTable.setDateTimeByParts("exp_date", row, 39953, 0); //do save retval = Cmg.workflowMappingSave(wmTable); wmTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table wopTable; Table arTable; Table boTable; Table boaTable; Table rtTable; Table rhTable; Table contextTable; Table wmTable; Table hcmTable; Table atTable; Table sTable; Table loutTable; Table waTable; Table atmmTable; Table atmtmTable; Table mtTable; Table blobsTable; wopTable = Cmg.workOrderProcessingCreateTable(); arTable = Cmg.actionRequestCreateTable(); boTable = Cmg.businessObjectCreateTable(); boaTable = Cmg.businessObjectAuxCreateTable(); rtTable = Cmg.rulesTemplateCreateTable(); rhTable = Cmg.rulesHeaderCreateTable(); contextTable = Cmg.contextCreateTable(); wmTable = Cmg.workflowMappingCreateTable(); hcmTable = Cmg.handlerClassMappingCreateTable(); atTable = Cmg.actionTypeCreateTable(); sTable = Cmg.statusCreateTable(); loutTable = Cmg.listOfUserTablesCreateTable(); waTable = Cmg.wopAttachmentsCreateTable(); atmmTable = Cmg.actionTypeMethodMappingCreateTable(); atmtmTable = Cmg.actionTypeMsgTypeMappingCreateTable(); mtTable = Cmg.miscTypeCreateTable(); blobsTable = Cmg.blobsCreateTable(); //add data to tables here //do save retval = Cmg.workOrderProcessingSave(wopTable); retval = Cmg.actionRequestSave(arTable); retval = Cmg.businessObjectSave(boTable); retval = Cmg.businessObjectAuxSave(boaTable); retval = Cmg.rulesTemplateSave(rtTable); retval = Cmg.rulesHeaderSave(rhTable); retval = Cmg.contextSave(contextTable); retval = Cmg.workflowMappingSave(wmTable); retval = Cmg.handlerClassMappingSave(hcmTable); retval = Cmg.actionTypeSave(atTable); retval = Cmg.statusSave(sTable); retval = Cmg.listOfUserTablesSave(loutTable); retval = Cmg.wopAttachmentsSave(waTable); retval = Cmg.actionTypeMethodMappingSave(atmmTable); retval = Cmg.actionTypeMsgTypeMappingSave(atmtmTable); retval = Cmg.miscTypeSave(mtTable); retval = Cmg.blobsSave(blobsTable); wopTable.destroy(); arTable.destroy(); boTable.destroy(); boaTable.destroy(); rtTable.destroy(); rhTable.destroy(); contextTable.destroy(); wmTable.destroy(); hcmTable.destroy(); atTable.destroy(); sTable.destroy(); loutTable.destroy(); waTable.destroy(); atmmTable.destroy(); atmtmTable.destroy(); mtTable.destroy(); blobsTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table atTable; atTable = Cmg.actionTypeCreateTable(); int row; row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20001); atTable.setString("cmg_action_name", row, "a_name"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20002); atTable.setString("cmg_action_name", row, "a_name1"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20003); atTable.setString("cmg_action_name", row, "a_name2"); atTable.setInt("non_workflow_based", row, 0); atTable.setInt("kicks_off_workflow", row, 1); atTable.setInt("needs_connex", row, 1); atTable.setInt("bus_obj_based", row, 1); atTable.setInt("needs_rules", row, 1); row = atTable.addRow(); atTable.setInt("cmg_action_type_id", row, 20004); atTable.setString("cmg_action_name", row, "a_name3"); atTable.setInt("non_workflow_based", row, 1); atTable.setInt("kicks_off_workflow", row, 0); atTable.setInt("needs_connex", row, 0); atTable.setInt("bus_obj_based", row, 0); atTable.setInt("needs_rules", row, 1); //do save retval = Cmg.actionTypeSave(atTable); atTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table sTable; sTable = Cmg.statusCreateTable(); int row; row = tTable.addRow(); tTable.setInt("status_id", row, 20001); tTable.setString("status_name", row, "s2_name"); row = tTable.addRow(); tTable.setInt("status_id", row, 20002); tTable.setString("status_name", row, "s2_name1"); row = tTable.addRow(); tTable.setInt("status_id", row, 20003); tTable.setString("status_name", row, "s2_name2"); row = tTable.addRow(); tTable.setInt("status_id", row, 20004); tTable.setString("status_name", row, "s2_name3"); //do save retval = Cmg.statusSave(sTable); sTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table loutTable; loutTable = Cmg.listOfUserTablesCreateTable(); int row; row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t1"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t2"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t3"); row = loutTable.addRow(); loutTable.setString("user_table_name", row, "t4"); //do save retval = Cmg.listOfUserTablesSave(loutTable); loutTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table waTable; waTable = Cmg.wopAttachmentsCreateTable(); int row; row = waTable.addRow(); waTable.setInt("wop_id", row, 20001); waTable.setInt("wop_seq_num", row, 0); waTable.setInt("seq_num", row, 0); waTable.setInt("attachment_type_id", row, 20003); waTable.setString("attachment_ref", row, "ref_1"); waTable.setInt("optional_blob_id", row, -1); //do save retval = Cmg.wopAttachmentsSave(waTable); waTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table atmtmTable; atmtmTable = Cmg.actionTypeMsgTypeMappingCreateTable(); int row; row = atmtmTable.addRow(); atmtmTable.setInt("cmg_atmtm_id", row, 20001); atmtmTable.setInt("cmg_context_id", row, 20001); atmtmTable.setInt("cmg_action_type_id", row, 20001); atmtmTable.setString("msg_type", row, "type 1"); atmtmTable.setDateTimeByParts("eff_date", row, 39953, 0); atmtmTable.setDateTimeByParts("exp_date", row, 39953, 0); atmtmTable.setInt("data_category", row, 1); atmtmTable.setInt("data_direction", row, 1); atmtmTable.setInt("msg_completes_action", row, 1); atmtmTable.setInt("make_it_pollable", row, 1); atmtmTable.setInt("allow_rerun_after_success", row, 1); atmtmTable.setString("connex_method_name", row, ""); //do save retval = Cmg.actionTypeMsgTypeMappingSave(atmtmTable); atmtmTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table mtTable; mtTable = Cmg.miscTypeCreateTable(); int row; row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20001); mtTable.setString("type_category", row, "MISC_1"); mtTable.setString("type_name", row, "t_name1"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20002); mtTable.setString("type_category", row, "MISC_2"); mtTable.setString("type_name", row, "t_name2"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20003); mtTable.setString("type_category", row, "MISC_3"); mtTable.setString("type_name", row, "t_name3"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); row = mtTable.addRow(); mtTable.setInt("cmg_misc_type_id", row, 20004); mtTable.setString("type_category", row, "MISC_4"); mtTable.setString("type_name", row, "t_name4"); mtTable.setDateTimeByParts("eff_date", row, 39800, 0); mtTable.setDateTimeByParts("exp_date", row, 39953, 0); //do save retval = Cmg.miscTypeSave(mtTable); mtTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table blobsTable; blobsTable = Cmg.blobsCreateTable(); int row; row = blobsTable.addRow(); byte[] b = new byte[10]; blobsTable.setInt("cmg_blob_id", row, -1); blobsTable.setByteArray(blobsTable.getColNum("blob_content"), row, b); blobsTable.setInt("blob_type_id", row, 1); blobsTable.setInt("blob_content_type_id", row, 1); blobsTable.setInt("blob_length_byte", row, 10); blobsTable.setDateTimeByParts("eff_date", row, 39953, 0); blobsTable.setDateTimeByParts("exp_date", row, 39953, 0); blobsTable.setInt("modified_by_id", row, 1); blobsTable.setInt("usage_count", row, 1); //do save retval = Cmg.blobsSave(blobsTable); blobsTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table contextTable; wopTable = Cmg.workOrderProcessingCreateTable(); arTable = Cmg.actionRequestCreateTable(); boTable = Cmg.businessObjectCreateTable(); boaTable = Cmg.businessObjectAuxCreateTable(); rtTable = Cmg.rulesTemplateCreateTable(); rhTable = Cmg.rulesHeaderCreateTable(); contextTable = Cmg.contextCreateTable(); wmTable = Cmg.workflowMappingCreateTable(); hcmTable = Cmg.handlerClassMappingCreateTable(); atTable = Cmg.actionTypeCreateTable(); sTable = Cmg.statusCreateTable(); loutTable = Cmg.listOfUserTablesCreateTable(); waTable = Cmg.wopAttachmentsCreateTable(); atmmTable = Cmg.actionTypeMethodMappingCreateTable(); atmtmTable = Cmg.actionTypeMsgTypeMappingCreateTable(); mtTable = Cmg.miscTypeCreateTable(); blobsTable = Cmg.blobsCreateTable(); int row; row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20001); contextTable.setString("context_name", row, "c_name"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20002); contextTable.setString("context_name", row, "c_name1"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20003); contextTable.setString("context_name", row, "c_name2"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); row = contextTable.addRow(); contextTable.setInt("cmg_context_id", row, 20004); contextTable.setString("context_name", row, "c_name3"); contextTable.setString("motion_product", row, "gas"); contextTable.setString("region_name", row, "North American"); contextTable.setString("msg_protocol", row, "HTML"); contextTable.setString("type_of_nomination", row, "t_nom"); contextTable.setInt("cbo_defn_xml_blob_id", row, -1); //do save retval = Cmg.contextSave(contextTable); contextTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table wopTable; wopTable = Cmg.workOrderProcessingCreateTable(); int row; row = wopTable.addRow(); wopTable.setInt("wop_id", row, 20001); wopTable.setInt("seq_num", row, 0); wopTable.setInt("input_blob_id", row, -1); wopTable.setInt("output_blob_id", row, -1); wopTable.setInt("status_id", row, 20001); wopTable.setString("result_cd", row, "result_cd"); wopTable.setString("result_msg", row, "message here"); wopTable.setInt("active_flag", row, 1); wopTable.setInt("pollable_flag", row, 1); wopTable.setInt("signallable_flag", row, 1); wopTable.setInt("needs_manual_intervention", row, 1); wopTable.setInt("pause_flag", row, 1); wopTable.setInt("nbr_of_tries", row, 1); wopTable.setInt("max_nbr_of_retrys", row, 5); wopTable.setDateTimeByParts("earliest_time", row, 39953, 0); wopTable.setDateTimeByParts("latest_time", row, 39953, 20); wopTable.setInt("cmg_action_type_id", row, 20001); wopTable.setString("message_id", row, "my message"); wopTable.setInt("serialized_action_blob_id", row, 1); wopTable.setInt("cmg_context_id", row, 20001); wopTable.setInt("has_attachments", row, 1); wopTable.setInt("non_workflow_based", row, 1); wopTable.setInt("prior_wop_id", row, 1); wopTable.setInt("currently_being_processed", row, 0); wopTable.setInt("priority_value", row, 1); wopTable.setInt("version_number", row, 0); //do save retval = Cmg.workOrderProcessingSave(wopTable); wopTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table hcmTable; hcmTable = Cmg.handlerClassMappingCreateTable(); int row; row = hcmTable.addRow(); hcmTable.setInt("cmg_hcm_id", row, -1); hcmTable.setInt("cmg_context_id", row, 20001); hcmTable.setInt("cmg_action_type_id", row, 20001); hcmTable.setString("class_name", row, "class0"); hcmTable.setString("default_class_name", row, "d_class0"); hcmTable.setDateTimeByParts("eff_date", row, 39953, 0); hcmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = hcmTable.addRow(); hcmTable.setInt("cmg_hcm_id", row, -1); hcmTable.setInt("cmg_context_id", row, 20004); hcmTable.setInt("cmg_action_type_id", row, 20001); hcmTable.setString("class_name", row, "class1"); hcmTable.setString("default_class_name", row, "d_class1"); hcmTable.setDateTimeByParts("eff_date", row, 39953, 0); hcmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = hcmTable.addRow(); hcmTable.setInt("cmg_hcm_id", row, -1); hcmTable.setInt("cmg_context_id", row, 20002); hcmTable.setInt("cmg_action_type_id", row, 20002); hcmTable.setString("class_name", row, "class2"); hcmTable.setString("default_class_name", row, "d_class2"); hcmTable.setDateTimeByParts("eff_date", row, 39953, 0); hcmTable.setDateTimeByParts("exp_date", row, 39953, 0); row = hcmTable.addRow(); hcmTable.setInt("cmg_hcm_id", row, -1); hcmTable.setInt("cmg_context_id", row, 20001); hcmTable.setInt("cmg_action_type_id", row, 20001); hcmTable.setString("class_name", row, "class3"); hcmTable.setString("default_class_name", row, "d_class3"); hcmTable.setDateTimeByParts("eff_date", row, 39953, 0); hcmTable.setDateTimeByParts("exp_date", row, 39953, 0); //do save retval = Cmg.handlerClassMappingSave(hcmTable); contextTable.destroy(); OConsole.oprint(retval); } }
```

```java
package com.customer.cmg; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table cboTable; cboTable = Cmg.cboWopAssocCreateTable(); int row = cboAssocTable.addRow(); cboAssocTable.setInt("wop_id", row, 1000); cboAssocTable.setInt("wop_seq_num", row, 1); cboAssocTable.setInt("bus_obj_id", row, 1000); //do save retval = Cmg.cboWopAssocSave(wopTable); cboTable .destroy(); OConsole.oprint(retval); } }
```

## Provenance

Embedded pages: `Cmg.html`, `Cmg_1.html`
