# XfFieldProcessTable

**Package:** `com.olf.openjvs.scenario_test_bridge.core`  
**Kind:** class  
**Declaration:** `public class XfFieldProcessTable extends java.lang.Object`

XfFieldProcessTable class provides various methods to retrieve XF field properties. Intended for use with the Scenario Test Automation Tool. Not recommended for general use.

## Constructors

### `XfFieldProcessTable`

```java
public XfFieldProcessTable()
```

No description documented.

## Methods

### `getSingleFieldProps`

```java
public static Table getSingleFieldProps(int xf_field) throws OException
```

Retrieves the XF field properties for the given XF field. MINIMUM_SYSTEM_VERSION: V22 SPECIFIC_CONTEXT: Intended for use with the Scenario Test Automation Tool. Not recommended for general use.

**Parameters**
- xf_field - The XF field.

**Returns:** Returns a table containing XF field properties for a single XF field.

**Throws**
- OException

**AvsFunction:** XF_GetFieldProcessTable_SingleFieldProps

**Example:** import com.olf.openjvs.scenario_test_bridge.core.*; public class SampleScript implements IScript { private final String xfNamespaceColName = "xf_namespace"; private final String logicalGroupColName = "logical_group"; private final String xfFieldColName = "xf_field"; private final String setFieldOrderColName = "setfield_order"; private final String isInputFieldColName = "is_input_field"; private final String isOutputFieldColName = "is_output_field"; public void execute(IContainerContext context) throws OException { // Get properties for TRANF_REFERENCE (72) Table propsTable = XfFieldProcessTable.getSingleFieldProps(72); if (propsTable.getNumRows() > 0) { int xfNamespace = propsTable.getInt(xfNamespaceColName, 1); String logicalGroup = propsTable.getString(logicalGroupColName, 1); int field = propsTable.getInt(xfFieldColName, 1); int setFieldOrder = propsTable.getInt(setFieldOrderColName, 1); boolean isInputField = propsTable.getInt(isInputFieldColName, 1) != 0; boolean isOutputField = propsTable.getInt(isOutputFieldColName, 1) != 0; OConsole.println(String.format("%s=%d", xfNamespaceColName, propsTable.getInt(xfNamespaceColName, 1))); OConsole.println(String.format("%s=%s", logicalGroupColName, propsTable.getString(logicalGroupColName, 1))); OConsole.println(String.format("%s=%d", xfFieldColName, propsTable.getInt(xfFieldColName, 1))); OConsole.println(String.format("%s=%d", setFieldOrderColName, propsTable.getInt(setFieldOrderColName, 1))); OConsole.println(String.format("%s=%d", isInputFieldColName, propsTable.getInt(isInputFieldColName, 1))); OConsole.println(String.format("%s=%d", isOutputFieldColName, propsTable.getInt(isOutputFieldColName, 1))); } } }

### `getSingleFieldPropsByLogicalGroup`

```java
public static Table getSingleFieldPropsByLogicalGroup(java.lang.String logical_group, int xf_field) throws OException
```

Retrieves the XF field properties for the given XF field belonging to the given logical group. MINIMUM_SYSTEM_VERSION: V22 SPECIFIC_CONTEXT: Intended for use with the Scenario Test Automation Tool. Not recommended for general use.

**Parameters**
- logical_group - The logical group for the processing of XF fields.
- xf_field - The XF field.

**Returns:** Returns a table containing XF field properties for a single XF field.

**Throws**
- OException

**AvsFunction:** XF_GetFieldProcessTable_SingleFieldPropsByLogicalGroup

**Example:** import com.olf.openjvs.scenario_test_bridge.core.*; public class SampleScript implements IScript { private final String xfNamespaceColName = "xf_namespace"; private final String logicalGroupColName = "logical_group"; private final String xfFieldColName = "xf_field"; private final String setFieldOrderColName = "setfield_order"; private final String isInputFieldColName = "is_input_field"; private final String isOutputFieldColName = "is_output_field"; public void execute(IContainerContext context) throws OException { // Get properties for logical group CreateCommPhysParcelFixedPriceDeal and TRANF_REFERENCE (72) Table propsTable = XfFieldProcessTable.getSingleFieldPropsByLogicalGroup("CreateCommPhysParcelFixedPriceDeal", 72); if (propsTable.getNumRows() > 0) { int xfNamespace = propsTable.getInt(xfNamespaceColName, 1); String logicalGroup = propsTable.getString(logicalGroupColName, 1); int field = propsTable.getInt(xfFieldColName, 1); int setFieldOrder = propsTable.getInt(setFieldOrderColName, 1); boolean isInputField = propsTable.getInt(isInputFieldColName, 1) != 0; boolean isOutputField = propsTable.getInt(isOutputFieldColName, 1) != 0; OConsole.println(String.format("%s=%d", xfNamespaceColName, propsTable.getInt(xfNamespaceColName, 1))); OConsole.println(String.format("%s=%s", logicalGroupColName, propsTable.getString(logicalGroupColName, 1))); OConsole.println(String.format("%s=%d", xfFieldColName, propsTable.getInt(xfFieldColName, 1))); OConsole.println(String.format("%s=%d", setFieldOrderColName, propsTable.getInt(setFieldOrderColName, 1))); OConsole.println(String.format("%s=%d", isInputFieldColName, propsTable.getInt(isInputFieldColName, 1))); OConsole.println(String.format("%s=%d", isOutputFieldColName, propsTable.getInt(isOutputFieldColName, 1))); } } }

### `getMutilpleFieldPropsByXfGroup`

```java
public static Table getMutilpleFieldPropsByXfGroup(int xf_group) throws OException
```

Retrieves the XF field properties for XF fields belonging to the given XF group. MINIMUM_SYSTEM_VERSION: V22 SPECIFIC_CONTEXT: Intended for use with the Scenario Test Automation Tool. Not recommended for general use.

**Parameters**
- xf_group - The XF group for the processing of XF fields.

**Returns:** Returns a table containing XF field properties for multiple XF fields.

**Throws**
- OException

**AvsFunction:** XF_GetFieldProcessTable_MutilpleFieldPropsByXFGroup

**Example:** import com.olf.openjvs.scenario_test_bridge.core.*; public class SampleScript implements IScript { private final String xfNamespaceColName = "xf_namespace"; private final String logicalGroupColName = "logical_group"; private final String xfFieldColName = "xf_field"; private final String setFieldOrderColName = "setfield_order"; private final String isInputFieldColName = "is_input_field"; private final String isOutputFieldColName = "is_output_field"; public void execute(IContainerContext context) throws OException { // Get properties for XF group 0 Table propsTable = XfFieldProcessTable.getMutilpleFieldPropsByXfGroup(0); int numRows = propsTable.getNumRows(); if (numRows > 0) { int xfNamespaceCol = propsTable.getColNum(xfNamespaceColName); int logicalGroupCol = propsTable.getColNum(logicalGroupColName); int xfFieldCol = propsTable.getColNum(xfFieldColName); int setFieldOrderCol = propsTable.getColNum(setFieldOrderColName); int isInputFieldCol = propsTable.getColNum(isInputFieldColName); int isOutputFieldCol = propsTable.getColNum(isOutputFieldColName); for (int row = 1; row <= numRows; row++) { int xfNamespace = propsTable.getInt(xfNamespaceCol, row); String logicalGroup = propsTable.getString(logicalGroupCol, row); int xfField = propsTable.getInt(xfFieldCol, row); int setFieldOrder = propsTable.getInt(setFieldOrderCol, row); boolean isInputField = propsTable.getInt(isInputFieldCol, row) != 0; boolean isOutputField = propsTable.getInt(isOutputFieldCol, row) != 0; OConsole.println(String.format("\nRow %d:", row)); OConsole.println(String.format("%s=%d", xfNamespaceColName, propsTable.getInt(xfNamespaceCol, row))); OConsole.println(String.format("%s=%s", logicalGroupColName, propsTable.getString(logicalGroupCol, row))); OConsole.println(String.format("%s=%d", xfFieldColName, propsTable.getInt(xfFieldCol, row))); OConsole.println(String.format("%s=%d", setFieldOrderColName, propsTable.getInt(setFieldOrderCol, row))); OConsole.println(String.format("%s=%d", isInputFieldColName, propsTable.getInt(isInputFieldCol, row))); OConsole.println(String.format("%s=%d", isOutputFieldColName, propsTable.getInt(isOutputFieldCol, row))); } } } }

### `getMultipleFieldPropsByLogicalGroup`

```java
public static Table getMultipleFieldPropsByLogicalGroup(int xf_namespace, java.lang.String logical_group) throws OException
```

Retrieves the XF field properties for XF fields belonging to the given namespace and logical group. MINIMUM_SYSTEM_VERSION: V22 SPECIFIC_CONTEXT: Intended for use with the Scenario Test Automation Tool. Not recommended for general use.

**Parameters**
- xf_namespace - The XF namespace that the XF field belongs to.
- logical_group - The logical group for the processing of XF fields.

**Returns:** Returns a table containing XF field properties for multiple XF fields.

**Throws**
- OException

**AvsFunction:** XF_GetFieldProcessTable_MultipleFieldPropsByLogicalGroup

**Example:** import com.olf.openjvs.scenario_test_bridge.core.*; public class SampleScript implements IScript { private final String xfNamespaceColName = "xf_namespace"; private final String logicalGroupColName = "logical_group"; private final String xfFieldColName = "xf_field"; private final String setFieldOrderColName = "setfield_order"; private final String isInputFieldColName = "is_input_field"; private final String isOutputFieldColName = "is_output_field"; public void execute(IContainerContext context) throws OException { // Get properties for namespace 0 and logical group CreateCommPhysParcelFixedPriceDeal Table propsTable = XfFieldProcessTable.getMultipleFieldPropsByLogicalGroup(0, "CreateCommPhysParcelFixedPriceDeal"); int numRows = propsTable.getNumRows(); if (numRows > 0) { int xfNamespaceCol = propsTable.getColNum(xfNamespaceColName); int logicalGroupCol = propsTable.getColNum(logicalGroupColName); int xfFieldCol = propsTable.getColNum(xfFieldColName); int setFieldOrderCol = propsTable.getColNum(setFieldOrderColName); int isInputFieldCol = propsTable.getColNum(isInputFieldColName); int isOutputFieldCol = propsTable.getColNum(isOutputFieldColName); for (int row = 1; row <= numRows; row++) { int xfNamespace = propsTable.getInt(xfNamespaceCol, row); String logicalGroup = propsTable.getString(logicalGroupCol, row); int xfField = propsTable.getInt(xfFieldCol, row); int setFieldOrder = propsTable.getInt(setFieldOrderCol, row); boolean isInputField = propsTable.getInt(isInputFieldCol, row) != 0; boolean isOutputField = propsTable.getInt(isOutputFieldCol, row) != 0; OConsole.println(String.format("\nRow %d:", row)); OConsole.println(String.format("%s=%d", xfNamespaceColName, propsTable.getInt(xfNamespaceCol, row))); OConsole.println(String.format("%s=%s", logicalGroupColName, propsTable.getString(logicalGroupCol, row))); OConsole.println(String.format("%s=%d", xfFieldColName, propsTable.getInt(xfFieldCol, row))); OConsole.println(String.format("%s=%d", setFieldOrderColName, propsTable.getInt(setFieldOrderCol, row))); OConsole.println(String.format("%s=%d", isInputFieldColName, propsTable.getInt(isInputFieldCol, row))); OConsole.println(String.format("%s=%d", isOutputFieldColName, propsTable.getInt(isOutputFieldCol, row))); } } } }

## Source examples

```java
import com.olf.openjvs.scenario_test_bridge.core.*; public class SampleScript implements IScript { private final String xfNamespaceColName = "xf_namespace"; private final String logicalGroupColName = "logical_group"; private final String xfFieldColName = "xf_field"; private final String setFieldOrderColName = "setfield_order"; private final String isInputFieldColName = "is_input_field"; private final String isOutputFieldColName = "is_output_field"; public void execute(IContainerContext context) throws OException { // Get properties for TRANF_REFERENCE (72) Table propsTable = XfFieldProcessTable.getSingleFieldProps(72); if (propsTable.getNumRows() > 0) { int xfNamespace = propsTable.getInt(xfNamespaceColName, 1); String logicalGroup = propsTable.getString(logicalGroupColName, 1); int field = propsTable.getInt(xfFieldColName, 1); int setFieldOrder = propsTable.getInt(setFieldOrderColName, 1); boolean isInputField = propsTable.getInt(isInputFieldColName, 1) != 0; boolean isOutputField = propsTable.getInt(isOutputFieldColName, 1) != 0; OConsole.println(String.format("%s=%d", xfNamespaceColName, propsTable.getInt(xfNamespaceColName, 1))); OConsole.println(String.format("%s=%s", logicalGroupColName, propsTable.getString(logicalGroupColName, 1))); OConsole.println(String.format("%s=%d", xfFieldColName, propsTable.getInt(xfFieldColName, 1))); OConsole.println(String.format("%s=%d", setFieldOrderColName, propsTable.getInt(setFieldOrderColName, 1))); OConsole.println(String.format("%s=%d", isInputFieldColName, propsTable.getInt(isInputFieldColName, 1))); OConsole.println(String.format("%s=%d", isOutputFieldColName, propsTable.getInt(isOutputFieldColName, 1))); } } }
```

```java
import com.olf.openjvs.scenario_test_bridge.core.*; public class SampleScript implements IScript { private final String xfNamespaceColName = "xf_namespace"; private final String logicalGroupColName = "logical_group"; private final String xfFieldColName = "xf_field"; private final String setFieldOrderColName = "setfield_order"; private final String isInputFieldColName = "is_input_field"; private final String isOutputFieldColName = "is_output_field"; public void execute(IContainerContext context) throws OException { // Get properties for logical group CreateCommPhysParcelFixedPriceDeal and TRANF_REFERENCE (72) Table propsTable = XfFieldProcessTable.getSingleFieldPropsByLogicalGroup("CreateCommPhysParcelFixedPriceDeal", 72); if (propsTable.getNumRows() > 0) { int xfNamespace = propsTable.getInt(xfNamespaceColName, 1); String logicalGroup = propsTable.getString(logicalGroupColName, 1); int field = propsTable.getInt(xfFieldColName, 1); int setFieldOrder = propsTable.getInt(setFieldOrderColName, 1); boolean isInputField = propsTable.getInt(isInputFieldColName, 1) != 0; boolean isOutputField = propsTable.getInt(isOutputFieldColName, 1) != 0; OConsole.println(String.format("%s=%d", xfNamespaceColName, propsTable.getInt(xfNamespaceColName, 1))); OConsole.println(String.format("%s=%s", logicalGroupColName, propsTable.getString(logicalGroupColName, 1))); OConsole.println(String.format("%s=%d", xfFieldColName, propsTable.getInt(xfFieldColName, 1))); OConsole.println(String.format("%s=%d", setFieldOrderColName, propsTable.getInt(setFieldOrderColName, 1))); OConsole.println(String.format("%s=%d", isInputFieldColName, propsTable.getInt(isInputFieldColName, 1))); OConsole.println(String.format("%s=%d", isOutputFieldColName, propsTable.getInt(isOutputFieldColName, 1))); } } }
```

```java
import com.olf.openjvs.scenario_test_bridge.core.*; public class SampleScript implements IScript { private final String xfNamespaceColName = "xf_namespace"; private final String logicalGroupColName = "logical_group"; private final String xfFieldColName = "xf_field"; private final String setFieldOrderColName = "setfield_order"; private final String isInputFieldColName = "is_input_field"; private final String isOutputFieldColName = "is_output_field"; public void execute(IContainerContext context) throws OException { // Get properties for XF group 0 Table propsTable = XfFieldProcessTable.getMutilpleFieldPropsByXfGroup(0); int numRows = propsTable.getNumRows(); if (numRows > 0) { int xfNamespaceCol = propsTable.getColNum(xfNamespaceColName); int logicalGroupCol = propsTable.getColNum(logicalGroupColName); int xfFieldCol = propsTable.getColNum(xfFieldColName); int setFieldOrderCol = propsTable.getColNum(setFieldOrderColName); int isInputFieldCol = propsTable.getColNum(isInputFieldColName); int isOutputFieldCol = propsTable.getColNum(isOutputFieldColName); for (int row = 1; row <= numRows; row++) { int xfNamespace = propsTable.getInt(xfNamespaceCol, row); String logicalGroup = propsTable.getString(logicalGroupCol, row); int xfField = propsTable.getInt(xfFieldCol, row); int setFieldOrder = propsTable.getInt(setFieldOrderCol, row); boolean isInputField = propsTable.getInt(isInputFieldCol, row) != 0; boolean isOutputField = propsTable.getInt(isOutputFieldCol, row) != 0; OConsole.println(String.format("\nRow %d:", row)); OConsole.println(String.format("%s=%d", xfNamespaceColName, propsTable.getInt(xfNamespaceCol, row))); OConsole.println(String.format("%s=%s", logicalGroupColName, propsTable.getString(logicalGroupCol, row))); OConsole.println(String.format("%s=%d", xfFieldColName, propsTable.getInt(xfFieldCol, row))); OConsole.println(String.format("%s=%d", setFieldOrderColName, propsTable.getInt(setFieldOrderCol, row))); OConsole.println(String.format("%s=%d", isInputFieldColName, propsTable.getInt(isInputFieldCol, row))); OConsole.println(String.format("%s=%d", isOutputFieldColName, propsTable.getInt(isOutputFieldCol, row))); } } } }
```

```java
import com.olf.openjvs.scenario_test_bridge.core.*; public class SampleScript implements IScript { private final String xfNamespaceColName = "xf_namespace"; private final String logicalGroupColName = "logical_group"; private final String xfFieldColName = "xf_field"; private final String setFieldOrderColName = "setfield_order"; private final String isInputFieldColName = "is_input_field"; private final String isOutputFieldColName = "is_output_field"; public void execute(IContainerContext context) throws OException { // Get properties for namespace 0 and logical group CreateCommPhysParcelFixedPriceDeal Table propsTable = XfFieldProcessTable.getMultipleFieldPropsByLogicalGroup(0, "CreateCommPhysParcelFixedPriceDeal"); int numRows = propsTable.getNumRows(); if (numRows > 0) { int xfNamespaceCol = propsTable.getColNum(xfNamespaceColName); int logicalGroupCol = propsTable.getColNum(logicalGroupColName); int xfFieldCol = propsTable.getColNum(xfFieldColName); int setFieldOrderCol = propsTable.getColNum(setFieldOrderColName); int isInputFieldCol = propsTable.getColNum(isInputFieldColName); int isOutputFieldCol = propsTable.getColNum(isOutputFieldColName); for (int row = 1; row <= numRows; row++) { int xfNamespace = propsTable.getInt(xfNamespaceCol, row); String logicalGroup = propsTable.getString(logicalGroupCol, row); int xfField = propsTable.getInt(xfFieldCol, row); int setFieldOrder = propsTable.getInt(setFieldOrderCol, row); boolean isInputField = propsTable.getInt(isInputFieldCol, row) != 0; boolean isOutputField = propsTable.getInt(isOutputFieldCol, row) != 0; OConsole.println(String.format("\nRow %d:", row)); OConsole.println(String.format("%s=%d", xfNamespaceColName, propsTable.getInt(xfNamespaceCol, row))); OConsole.println(String.format("%s=%s", logicalGroupColName, propsTable.getString(logicalGroupCol, row))); OConsole.println(String.format("%s=%d", xfFieldColName, propsTable.getInt(xfFieldCol, row))); OConsole.println(String.format("%s=%d", setFieldOrderColName, propsTable.getInt(setFieldOrderCol, row))); OConsole.println(String.format("%s=%d", isInputFieldColName, propsTable.getInt(isInputFieldCol, row))); OConsole.println(String.format("%s=%d", isOutputFieldColName, propsTable.getInt(isOutputFieldCol, row))); } } } }
```

## Provenance

Embedded pages: `XfFieldProcessTable.html`, `XfFieldProcessTable_1.html`
