# ResetParam

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ResetParam extends OIntPtr`

This class procides functionalitly for dealing with transaction reset objects

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ResetParam wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `resetsToTable`

```java
public Table resetsToTable() throws OException
```

Allows for a Table representation of all the groups and trees in the ResetParam MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** A Table representation of the ResetParam

**Throws**
- OException

**AvsFunction:** RESET_PARAM_ResetsToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }

### `leafResetsToTable`

```java
public Table leafResetsToTable() throws OException
```

Allows for a Table representation of the leaf nodes in the ResetParam MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** A Table representation of the leaf nodes in the ResetParam

**Throws**
- OException

**AvsFunction:** RESET_PARAM_LeafResetsToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.leafResetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }

### `setField`

```java
public int setField( RESETF_FIELD field, int treeNum, int nodeID, java.lang.String name, java.lang.String edit_string) throws OException
```

Given a valid RESETF field, a valid tree identifier and a valid reset identifier, this method will set representing input string to the RESETF field. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - RESETF field we are trying to set
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree
- name - Name of the RESETF field. It may be defaulted to a null string
- edit_string - String representation of the value trying to be set in the field

**Returns:** A positive number on success. A non positive number on failure.

**Throws**
- OException

**AvsFunction:** RESETF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); resetParam.setField(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0, "", "1"); resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }

### `setField`

```java
public int setField( RESETF_FIELD field, int treeNum, int nodeID, java.lang.String name, java.lang.String edit_string, int seq_num_3) throws OException
```

Given a valid RESETF field, a valid tree identifier and a valid reset identifier, this method will set representing input string to the RESETF field. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - RESETF field we are trying to set
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree
- name - Name of the RESETF field. It may be defaulted to a null string
- edit_string - String representation of the value trying to be set in the field
- seq_num_3 -

**Returns:** A positive number on success. A non positive number on failure.

**Throws**
- OException

**AvsFunction:** RESETF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); resetParam.setField(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0, "", "1", -1); resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }

### `setField`

```java
public int setField( RESETF_FIELD field, int treeNum, int nodeID, java.lang.String name, java.lang.String edit_string, int seq_num_3, int seq_num_4) throws OException
```

Given a valid RESETF field, a valid tree identifier and a valid reset identifier, this method will set representing input string to the RESETF field. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - RESETF field we are trying to set
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree
- name - Name of the RESETF field. It may be defaulted to a null string
- edit_string - String representation of the value trying to be set in the field
- seq_num_3 -
- seq_num_4 -

**Returns:** A positive number on success. A non positive number on failure.

**Throws**
- OException

**AvsFunction:** RESETF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); resetParam.setField(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0, "", "1", -1, -1); resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }

### `setField`

```java
public int setField( RESETF_FIELD field, int treeNum, int nodeID, java.lang.String name, java.lang.String edit_string, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

Given a valid RESETF field, a valid tree identifier and a valid reset identifier, this method will set representing input string to the RESETF field. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - RESETF field we are trying to set
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree
- name - Name of the RESETF field. It may be defaulted to a null string
- edit_string - String representation of the value trying to be set in the field
- seq_num_3 -
- seq_num_4 -
- seq_num_5 -

**Returns:** A positive number on success. A non positive number on failure.

**Throws**
- OException

**AvsFunction:** RESETF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); resetParam.setField(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0, "", "1", -1, -1, -1); resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }

### `getFieldInt`

```java
public int getFieldInt( RESETF_FIELD field, int treeNum, int nodeID) throws OException
```

Given a valid RESETF integer field, a valid tree identifier and a valid reset identifier, this method will return an int representing the RESETF field. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - RESETF field we are trying to get. It should be a integer based RESETF field
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree

**Returns:** int representing the RESETF field given on success. -1 on failure.

**Throws**
- OException

**AvsFunction:** RESETF_ValueGetResetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); int value = resetParam.getFieldInt(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0); OConsole.oprint("Value: " + value); } }

### `getFieldDouble`

```java
public double getFieldDouble( RESETF_FIELD field, int treeNum, int nodeID) throws OException
```

Given a valid RESETF double field, a valid tree identifier and a valid reset identifier, this method will return an double representing the RESETF field. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - RESETF field we are trying to get. It should be a double based RESETF field
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree

**Returns:** double representing the RESETF field given on success. -1.0 on failure.

**Throws**
- OException

**AvsFunction:** RESETF_ValueGetResetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); double value = resetParam.getFieldDouble(RESETF_FIELD.RESETF_VALUE, 0, 0); OConsole.oprint("Value: " + value); } }

### `getFieldString`

```java
public java.lang.String getFieldString( RESETF_FIELD field, int treeNum, int nodeID) throws OException
```

Given a valid RESETF string field, a valid tree identifier and a valid reset identifier, this method will return an string representing the RESETF field. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - RESETF field we are trying to get. It should be a string based RESETF field
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree

**Returns:** string representing the RESETF field given on success. null string on failure.

**Throws**
- OException

**AvsFunction:** RESETF_ValueGetResetFieldString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); String value = resetParam.getFieldString(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0); OConsole.oprint("Value: " + value); } }

### `getFieldDate`

```java
public int getFieldDate( RESETF_FIELD field, int treeNum, int nodeID) throws OException
```

Given a valid RESETF date field, a valid tree identifier and a valid reset identifier, this method will return an integer representing the RESETF date field. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - RESETF field we are trying to get. It should be a date based RESETF field
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree

**Returns:** Integer representing the RESETF date field given on success. -1 on failure.

**Throws**
- OException

**AvsFunction:** RESETF_ValueGetResetFieldJDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); int reset_date = resetParam.getFieldDate(RESETF_FIELD.RESETF_RESET_DATE, 0, 0); OConsole.oprint("Reset Date: " + reset_date); } }

### `groupAdd`

```java
public int groupAdd( RESETF_GROUP group, RESETF_GROUP_ACTION action, int treeNum, int nodeID) throws OException
```

This provides the ability to add and delete group data from a RESETF record. Currently the only group supported is RESETF_RESET_TYPE_RESET_GROUP and the only action is RESETF_GROUP_ADD_ACTION_DELETE. This means the user has the ability to delete an individual node from a tree. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- group - RESETF_GROUP to perform the action on.
- action - RESETF_GROUP_ACTION the user wants to perform
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree

**Throws**
- OException

**AvsFunction:** RESETF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); resetParam.groupAdd(RESETF_GROUP.RESETF_GROUP_RESET, RESETF_GROUP_ACTION.RESETF_GROUP_ADD_ACTION_DELETE, 0, 0); } }

### `groupAdd`

```java
public int groupAdd( RESETF_GROUP group, RESETF_GROUP_ACTION action, int treeNum, int nodeID, int seq_num_3) throws OException
```

This provides the ability to add and delete group data from a RESETF record. Currently the only group supported is RESETF_RESET_TYPE_RESET_GROUP and the only action is RESETF_GROUP_ADD_ACTION_DELETE. This means the user has the ability to delete an individual node from a tree. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- group - RESETF_GROUP to perform the action on.
- action - RESETF_GROUP_ACTION the user wants to perform
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** RESETF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); resetParam.groupAdd(RESETF_GROUP.RESETF_GROUP_RESET, RESETF_GROUP_ACTION.RESETF_GROUP_ADD_ACTION_DELETE, 0, 0); } }

### `groupAdd`

```java
public int groupAdd( RESETF_GROUP group, RESETF_GROUP_ACTION action, int treeNum, int nodeID, int seq_num_3, int seq_num_4) throws OException
```

This provides the ability to add and delete group data from a RESETF record. Currently the only group supported is RESETF_RESET_TYPE_RESET_GROUP and the only action is RESETF_GROUP_ADD_ACTION_DELETE. This means the user has the ability to delete an individual node from a tree. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- group - RESETF_GROUP to perform the action on.
- action - RESETF_GROUP_ACTION the user wants to perform
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** RESETF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); resetParam.groupAdd(RESETF_GROUP.RESETF_GROUP_RESET, RESETF_GROUP_ACTION.RESETF_GROUP_ADD_ACTION_DELETE, 0, 0); } }

### `groupAdd`

```java
public int groupAdd( RESETF_GROUP group, RESETF_GROUP_ACTION action, int treeNum, int nodeID, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This provides the ability to add and delete group data from a RESETF record. Currently the only group supported is RESETF_RESET_TYPE_RESET_GROUP and the only action is RESETF_GROUP_ADD_ACTION_DELETE. This means the user has the ability to delete an individual node from a tree. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- group - RESETF_GROUP to perform the action on.
- action - RESETF_GROUP_ACTION the user wants to perform
- treeNum - Tree identifier in the ResetParam
- nodeID - Node identifier in the tree
- seq_num_3 -
- seq_num_4 -
- seq_num_5 -

**Returns:** TRANF_FUNC_RETURN_SUCCEED on success. An error value less than or equal to zero on failure.

**Throws**
- OException

**AvsFunction:** RESETF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); resetParam.groupAdd(RESETF_GROUP.RESETF_GROUP_RESET, RESETF_GROUP_ACTION.RESETF_GROUP_ADD_ACTION_DELETE, 0, 0); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.leafResetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); resetParam.setField(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0, "", "1"); resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); resetParam.setField(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0, "", "1", -1); resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); resetParam.setField(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0, "", "1", -1, -1); resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); Table resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); resetParam.setField(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0, "", "1", -1, -1, -1); resetParamTable = resetParam.resetsToTable(); resetParamTable.viewTable(); resetParamTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); int value = resetParam.getFieldInt(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0); OConsole.oprint("Value: " + value); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); double value = resetParam.getFieldDouble(RESETF_FIELD.RESETF_VALUE, 0, 0); OConsole.oprint("Value: " + value); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); String value = resetParam.getFieldString(RESETF_FIELD.RESETF_VALUE_STATUS, 0, 0); OConsole.oprint("Value: " + value); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); int reset_date = resetParam.getFieldDate(RESETF_FIELD.RESETF_RESET_DATE, 0, 0); OConsole.oprint("Reset Date: " + reset_date); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestResetParam implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(29733); ResetParam resetParam = tran.getResetParam(0); resetParam.groupAdd(RESETF_GROUP.RESETF_GROUP_RESET, RESETF_GROUP_ACTION.RESETF_GROUP_ADD_ACTION_DELETE, 0, 0); } }
```

## Provenance

Embedded pages: `ResetParam.html`, `ResetParam_1.html`
