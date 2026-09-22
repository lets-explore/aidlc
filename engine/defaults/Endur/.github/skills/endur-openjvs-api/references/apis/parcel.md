# Parcel

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Parcel extends OIntPtr implements java.lang.AutoCloseable`

Interface for dealing with Parcels and their association to Transactions

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static Parcel wrapCPtr(long cPtr, boolean ownPtr)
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

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String name, java.lang.String edit_string) throws OException
```

This method will set the field specified on a parcel to the value specified by 'edit_string'

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- edit_string - The user input string

**Returns:** If this field is changed the return value is 1. If the field is not changed because it is already set to the value specified by the 'edit_string' the return value is 2. If there is a failure setting the field an exception is thrown.

**Throws**
- OException - OException, if exception is thrown it means there's an error while trying to set the field or field is readonly or not applicable.

**AvsFunction:** SCRIPT_PARCELF_SetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0"); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2) throws OException
```

This method will set the field specified on a parcel to the value specified by 'edit_string'

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- edit_string - The user input string
- seq_num_2 - The second sequence number

**Returns:** If this field is changed the return value is 1. If the field is not changed because it is already set to the value specified by the 'edit_string' the return value is 2. If there is a failure setting the field an exception is thrown.

**Throws**
- OException - OException, if exception is thrown it means there's an error while trying to set the field or field is readonly or not applicable.

**AvsFunction:** SCRIPT_PARCELF_SetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0", -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3) throws OException
```

This method will set the field specified on a parcel to the value specified by 'edit_string'

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- edit_string - The user input string
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number

**Returns:** If this field is changed the return value is 1. If the field is not changed because it is already set to the value specified by the 'edit_string' the return value is 2. If there is a failure setting the field an exception is thrown.

**Throws**
- OException - OException, if exception is thrown it means there's an error while trying to set the field or field is readonly or not applicable.

**AvsFunction:** SCRIPT_PARCELF_SetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0", -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method will set the field specified on a parcel to the value specified by 'edit_string'

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- edit_string - The user input string
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number

**Returns:** If this field is changed the return value is 1. If the field is not changed because it is already set to the value specified by the 'edit_string' the return value is 2. If there is a failure setting the field an exception is thrown.

**Throws**
- OException - OException, if exception is thrown it means there's an error while trying to set the field or field is readonly or not applicable.

**AvsFunction:** SCRIPT_PARCELF_SetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0", -1, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method will set the field specified on a parcel to the value specified by 'edit_string' MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- edit_string - The user input string
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number
- seq_num_5 - The fifth sequence number

**Returns:** If this field is changed the return value is 1. If the field is not changed because it is already set to the value specified by the 'edit_string' the return value is 2. If there is a failure setting the field an exception is thrown.

**Throws**
- OException - OException, if exception is thrown it means there's an error while trying to set the field or field is readonly or not applicable.

**AvsFunction:** SCRIPT_PARCELF_SetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0", -1, -1, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `groupAdd`

```java
public int groupAdd( PARCELF_GROUP group, int side, TRANF_GROUP_ACTION action) throws OException
```

This method will add a parcel to the underlying transaction associated with this parcel.

**Parameters**
- group - The parcel group
- side - The side
- action - The action to perform

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GroupAdd

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `groupAdd`

```java
public int groupAdd( PARCELF_GROUP group, int side, TRANF_GROUP_ACTION action, int seq_num_2) throws OException
```

This method will add a parcel to the underlying transaction associated with this parcel.

**Parameters**
- group - The parcel group
- side - The side
- action - The action to perform
- seq_num_2 - The second sequence number

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GroupAdd

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `groupAdd`

```java
public int groupAdd( PARCELF_GROUP group, int side, TRANF_GROUP_ACTION action, int seq_num_2, int seq_num_3) throws OException
```

This method will add a parcel to the underlying transaction associated with this parcel.

**Parameters**
- group - The parcel group
- side - The side
- action - The action to perform
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GroupAdd

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `groupAdd`

```java
public int groupAdd( PARCELF_GROUP group, int side, TRANF_GROUP_ACTION action, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method will add a parcel to the underlying transaction associated with this parcel.

**Parameters**
- group - The parcel group
- side - The side
- action - The action to perform
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GroupAdd

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY, -1, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `groupAdd`

```java
public int groupAdd( PARCELF_GROUP group, int side, TRANF_GROUP_ACTION action, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method will add a parcel to the underlying transaction associated with this parcel. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- group - The parcel group
- side - The side
- action - The action to perform
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number
- seq_num_5 - The fifth sequence number

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GroupAdd

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY, -1, -1, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }

### `getField`

```java
public java.lang.String getField( PARCELF_FIELD field, int side) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The parcel field
- side - The side

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0)); } } }

### `getField`

```java
public java.lang.String getField( PARCELF_FIELD field, int side, java.lang.String name) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "")); } } }

### `getField`

```java
public java.lang.String getField( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1)); } } }

### `getField`

```java
public java.lang.String getField( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); } } }

### `getField`

```java
public java.lang.String getField( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1, -1)); } } }

### `getField`

```java
public java.lang.String getField( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method retrieves the string value of the field specified. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number
- seq_num_5 - The fifth sequence number

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetField

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1, -1, -1)); } } }

### `getFieldInt`

```java
public int getFieldInt( PARCELF_FIELD field, int side) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The parcel field
- side - The side

**Returns:** Integer value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldInt

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0)); } } }

### `getFieldInt`

```java
public int getFieldInt( PARCELF_FIELD field, int side, java.lang.String name) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name

**Returns:** Integer value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldInt

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "")); } } }

### `getFieldInt`

```java
public int getFieldInt( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number

**Returns:** Integer value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldInt

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1)); } } }

### `getFieldInt`

```java
public int getFieldInt( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number

**Returns:** Integer value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldInt

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1)); } } }

### `getFieldInt`

```java
public int getFieldInt( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number

**Returns:** Integer value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldInt

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1, -1)); } } }

### `getFieldInt`

```java
public int getFieldInt( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method retrieves the integer value of the field specified. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number
- seq_num_5 - The fifth sequence number

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldInt

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1, -1, -1)); } } }

### `getFieldDouble`

```java
public double getFieldDouble( PARCELF_FIELD field, int side) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The parcel field
- side - The side

**Returns:** Double value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldDouble

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0)); } } }

### `getFieldDouble`

```java
public double getFieldDouble( PARCELF_FIELD field, int side, java.lang.String name) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name

**Returns:** Double value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldDouble

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "")); } } }

### `getFieldDouble`

```java
public double getFieldDouble( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number

**Returns:** Double value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldDouble

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", -1)); } } }

### `getFieldDouble`

```java
public double getFieldDouble( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number

**Returns:** Double value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldDouble

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", -1, -1)); } } }

### `getFieldDouble`

```java
public double getFieldDouble( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number

**Returns:** Double value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldDouble

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", -1, -1, -1)); } } }

### `getFieldDouble`

```java
public double getFieldDouble( PARCELF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method retrieves the double value of the field specified. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- field - The parcel field
- side - The side
- name - The parcel info name
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number
- seq_num_5 - The fifth sequence number

**Returns:** Double value of field.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_GetFieldDouble

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", -1, -1, -1, -1)); } } }

### `getTran`

```java
public Transaction getTran() throws OException
```

This method gets the underlying tran from the parcel. MINIMUM_SYSTEM_VERSION: V10R2

**Returns:** A valid Transaction object, or null if the transaction has not been loaded.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCEL_get_tran

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, ); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); Transaction parcelTran = parcel.getTran(); // ... do something with parcelTran } } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String info_name, int id) throws OException
```

This method will set the field specified on a parcel to the value specified by id. This is necessary for fields where there could be multiple string values for a given field that are associated with different id. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- field - The parcel field
- side - The side
- info_name - Needed only when field=PARCELF_FIELD.PARCELF_PARCEL_INFO, otherwise the argument is ignored and may be set to "". Specifies the PARCEL_INFO field for which a value is to be set.
- id - The new value for this field

**Returns:** 0 on success. Otherwise non-zero

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_SetFieldById

**Example:** package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String info_name, int id, int seq_num_2) throws OException
```

This method will set the field specified on a parcel to the value specified by id. This is necessary for fields where there could be multiple string values for a given field that are associated with different id. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- field - The parcel field
- side - The side
- info_name - Needed only when field=PARCELF_FIELD.PARCELF_PARCEL_INFO, otherwise the argument is ignored and may be set to "". Specifies the PARCEL_INFO field for which a value is to be set.
- id - The new value for this field
- seq_num_2 - The second sequence number

**Returns:** 0 on success. Otherwise non-zero

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_SetFieldById

**Example:** package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003, -1, -1, -1, -1 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String info_name, int id, int seq_num_2, int seq_num_3) throws OException
```

This method will set the field specified on a parcel to the value specified by id. This is necessary for fields where there could be multiple string values for a given field that are associated with different id. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- field - The parcel field
- side - The side
- info_name - Needed only when field=PARCELF_FIELD.PARCELF_PARCEL_INFO, otherwise the argument is ignored and may be set to "". Specifies the PARCEL_INFO field for which a value is to be set.
- id - The new value for this field
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number

**Returns:** 0 on success. Otherwise non-zero

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_SetFieldById

**Example:** package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003, -1, -1 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String info_name, int id, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method will set the field specified on a parcel to the value specified by id. This is necessary for fields where there could be multiple string values for a given field that are associated with different id. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- field - The parcel field
- side - The side
- info_name - Needed only when field=PARCELF_FIELD.PARCELF_PARCEL_INFO, otherwise the argument is ignored and may be set to "". Specifies the PARCEL_INFO field for which a value is to be set.
- id - The new value for this field
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number

**Returns:** 0 on success. Otherwise non-zero

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_SetFieldById

**Example:** package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003, -1, -1, -1 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }

### `setField`

```java
public int setField( PARCELF_FIELD field, int side, java.lang.String info_name, int id, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method will set the field specified on a parcel to the value specified by id. This is necessary for fields where there could be multiple string values for a given field that are associated with different id. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- field - The parcel field
- side - The side
- info_name - Needed only when field=PARCELF_FIELD.PARCELF_PARCEL_INFO, otherwise the argument is ignored and may be set to "". Specifies the PARCEL_INFO field for which a value is to be set.
- id - The new value for this field
- seq_num_2 - The second sequence number
- seq_num_3 - The third sequence number
- seq_num_4 - The fourth sequence number
- seq_num_5 - The fifth sequence number

**Returns:** 0 on success. Otherwise non-zero

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCELF_SetFieldById

**Example:** package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003, -1, -1, -1, -1 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }

### `getParcelFees`

```java
public Table getParcelFees() throws OException
```

Retrieve all the fees tied to the given parcel and side. If side is not given or if the given side is a financial side then it will retrieve only financial fees tied to the given parcel. MINIMUM_SYSTEM_VERSION: V23

**Returns:** A table that contains the side, the fee seq num, the fee def type and fee id. The table columns are "side", "fee_seq_num", "fee_def_type" and "fee_id". The table should be disposed by the caller.

**Throws**
- OException - OException on internal failure or invalid paramters.

**AvsFunction:** SCRIPT_PARCEL_GetParcelFees

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.TRANF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355, 1); Table parcelFees = p.getParcelFees()){ if(parcelFees.getNumRows() > 0){ int feeSeqNum = parcelFees.getInt("fee_seq_num", 1); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_DESC1, 1, "", "Test description", feeSeqNum); } } } }

### `getParcelFees`

```java
public Table getParcelFees(int fee_side) throws OException
```

Retrieve all the fees tied to the given parcel and side. If side is not given or if the given side is a financial side then it will retrieve only financial fees tied to the given parcel. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- fee_side - Specific side for the fees.

**Returns:** A table that contains the side, the fee seq num, the fee def type and fee id. The table columns are "side", "fee_seq_num", "fee_def_type" and "fee_id". The table should be disposed by the caller.

**Throws**
- OException - OException on internal failure or invalid paramters.

**AvsFunction:** SCRIPT_PARCEL_GetParcelFees

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.TRANF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355, 1); Table parcelFees = p.getParcelFees(1)){ if(parcelFees.getNumRows() > 0){ int feeSeqNum = parcelFees.getInt("fee_seq_num", 1); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_DESC1, 1, "", "Test description", feeSeqNum); } } } }

### `getParcelFees`

```java
public Table getParcelFees(int fee_side, int fee_type) throws OException
```

Retrieve all the fees tied to the given parcel and side. If side is not given or if the given side is a financial side then it will retrieve only financial fees tied to the given parcel. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- fee_side - Specific side for the fees.
- fee_type - Specific fee type. If not given, it will retrieve all fee types

**Returns:** A table that contains the side, the fee seq num, the fee def type and fee id. The table columns are "side", "fee_seq_num", "fee_def_type" and "fee_id". The table should be disposed by the caller.

**Throws**
- OException - OException on internal failure or invalid paramters.

**AvsFunction:** SCRIPT_PARCEL_GetParcelFees

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.TRANF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355, 1); Table parcelFees = p.getParcelFees(1, 1000)){ if(parcelFees.getNumRows() > 0){ int feeSeqNum = parcelFees.getInt("fee_seq_num", 1); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_DESC1, 1, "", "Test description", feeSeqNum); } } } }

### `getDailyPnlTable`

```java
public Table getDailyPnlTable() throws OException
```

This method returns a table of what the PnL would be for a set of potential movement dates. MINIMUM_SYSTEM_VERSION: V23

**Returns:** The daily pnl table on success. OException on failure. The daily pnl table contains a date column followed by a pnl column. The pnl column will be named with the leg number and titled with the location on the leg. The table has one row for each date between the parcels operational start and end date with the associated pnl for the parcel if it was moved on that date.

**Throws**
- OException - OException if the function fails to retrieve the daily pnl table.

**AvsFunction:** SCRIPT_PARCEL_GetDailyPnlTable

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { try (Table dailyPnl = parcel.getDailyPnlTable(); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }

### `getDailyPnlTable`

```java
public Table getDailyPnlTable(int start_date) throws OException
```

This method returns a table of what the PnL would be for a set of potential movement dates. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- start_date - The start date to use. The end date will be defaulted to the parcel's operational end date.

**Returns:** The daily pnl table on success. OException on failure. The daily pnl table contains a date column followed by a pnl column. The pnl column will be named with the leg number and titled with the location on the leg. The table has one row for each date between the start date argument and the parcel's operational end date with the associated pnl for the parcel if it was moved on that date.

**Throws**
- OException - OException if the function fails to retrieve the daily pnl table.

**AvsFunction:** SCRIPT_PARCEL_GetDailyPnlTable

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); try (Table dailyPnl = parcel.getDailyPnlTable(startDate); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }

### `getDailyPnlTable`

```java
public Table getDailyPnlTable(int start_date, int end_date) throws OException
```

This method returns a table of what the PnL would be for a set of potential movement dates. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- start_date - The start date to use.
- end_date - The end date to use.

**Returns:** The daily pnl table on success. OException on failure. The daily pnl table contains a date column followed by a pnl column. The pnl column will be named with the leg number and titled with the location on the leg. The table has one row for each date between the start and end date argument with the associated pnl for the parcel if it was moved on that date.

**Throws**
- OException - OException if the function fails to retrieve the daily pnl table.

**AvsFunction:** SCRIPT_PARCEL_GetDailyPnlTable

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }

### `getDailyPnlTable`

```java
public Table getDailyPnlTable(int start_date, int end_date, int currency) throws OException
```

This method returns a table of what the PnL would be for a set of potential movement dates. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- start_date - The start date to use.
- end_date - The end date to use.
- currency - The currency of the pnl.

**Returns:** The daily pnl table on success. OException on failure. The daily pnl table contains a date column followed by a pnl column. The pnl column will be named with the leg number and titled with the location on the leg. The table has one row for each date between the start and end date argument with the associated pnl for the parcel if it was moved on that date. The currency of the pnl will be converted to the currency argument if the currency argument is different than the currency of the parcels financial leg.

**Throws**
- OException - OException if the function fails to retrieve the daily pnl table.

**AvsFunction:** SCRIPT_PARCEL_GetDailyPnlTable

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); int currency = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate, currency); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }

### `getDailyPnlTable`

```java
public Table getDailyPnlTable(int start_date, int end_date, int currency, boolean apply_discount_factor) throws OException
```

This method returns a table of what the PnL would be for a set of potential movement dates. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- start_date - The start date to use.
- end_date - The end date to use.
- currency - The currency of the pnl.
- apply_discount_factor - Should discount factor by applied to the pnl.

**Returns:** The daily pnl table on success. OException on failure. The daily pnl table contains a date column followed by a pnl column. The pnl column will be named with the leg number and titled with the location on the leg. The table has one row for each date between the start and end date argument with the associated pnl for the parcel if it was moved on that date. The currency of the pnl will be converted to the currency argument if the currency argument is different than the currency of the parcels financial leg. The apply_discount_factor parameter will be used to determine if the pnl will include discount factor.

**Throws**
- OException - OException if the function fails to retrieve the daily pnl table.

**AvsFunction:** SCRIPT_PARCEL_GetDailyPnlTable

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); int currency = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); Boolean applyDiscountFactor = true; try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate, currency, applyDiscountFactor); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }

### `getDailyPnlTable`

```java
public Table getDailyPnlTable(int start_date, int end_date, int currency, boolean apply_discount_factor, boolean include_optional_legs) throws OException
```

This method returns a table of what the PnL would be for a set of potential movement dates. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- start_date - The start date to use.
- end_date - The end date to use.
- currency - The currency of the pnl.
- apply_discount_factor - Should discount factor by applied to the pnl.
- include_optional_legs - Should the report include a pnl column for each optional leg the parcel could be moved to.

**Returns:** The daily pnl table on success. OException on failure. The daily pnl table contains a date column followed by pnl columns. The table has one row for each date between the start and end date argument with the associated pnl for the parcel if it was moved on that date. The currency of the pnl will be converted to the currency argument if the currency argument is different than the currency of the parcels financial leg. The apply_discount_factor parameter will be used to determine if the pnl will include discount factor. If the include_optional_legs column is true then additional pnl columns will be added to the table for each optional leg the parcel could be moved to. Each pnl column will be named with the leg number and titled with the location on the leg.

**Throws**
- OException - OException if the function fails to retrieve the daily pnl table.

**AvsFunction:** SCRIPT_PARCEL_GetDailyPnlTable

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); int currency = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); Boolean applyDiscountFactor = true; Boolean includeOptionalLegs = true; try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate, currency, applyDiscountFactor, includeOptionalLegs); ) { int numRows = dailyPnl.getNumRows(); int numCols = dailyPnl.getNumCols(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); String dateString = String.format("Date (%s)", formattedDate.trim()); StringBuilder pnlString = new StringBuilder(); for (int col = 2; col<=numCols;col++) { Double pnl = dailyPnl.getDouble(col, row); pnlString.append(String.format("%s(%f) ", dailyPnl.getColTitle(col), pnl)); } OConsole.oprint(String.format("%s %s%n", dateString, pnlString)); } } } } }

### `getDailyPnlTable`

```java
public Table getDailyPnlTable(int start_date, int end_date, int currency, boolean apply_discount_factor, boolean include_optional_legs, Table additional_costs) throws OException
```

This method returns a table of what the PnL would be for a set of potential movement dates. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- start_date - The start date to use.
- end_date - The end date to use.
- currency - The currency of the pnl.
- apply_discount_factor - Should discount factor by applied to the pnl.
- include_optional_legs - Should the report include a pnl column for each optional leg the parcel could be moved to.
- additional_costs - Provide a 2 column table with additional costs to apply to the pnl by leg. The first column is the leg number and the second column is a the cost(double) to subtract from the pnl on each row.

**Returns:** The daily pnl table on success. OException on failure. The daily pnl table contains a date column followed by pnl columns. The table has one row for each date between the start and end date argument with the associated pnl for the parcel if it was moved on that date. The currency of the pnl will be converted to the currency argument if the currency argument is different than the currency of the parcels financial leg. The apply_discount_factor parameter will be used to determine if the pnl will include discount factor. If the include_optional_legs column is true then additional pnl columns will be added to the table for each optional leg the parcel could be moved to. Each pnl column will be named with the leg number and titled with the location on the leg. The additional costs parameter provides a 2 column table with additional costs to apply to the pnl by leg. The first column is the leg number and the second column is a the cost(double) to subtract from the pnl on each row. See sample code for an example of the additional costs table.

**Throws**
- OException - OException if the function fails to retrieve the daily pnl table.

**AvsFunction:** SCRIPT_PARCEL_GetDailyPnlTable

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); Table additionalCosts = getAdditionalCosts()) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); int currency = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); Boolean applyDiscountFactor = true; Boolean includeOptionalLegs = true; try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate, currency, applyDiscountFactor, includeOptionalLegs, additionalCosts); ) { int numRows = dailyPnl.getNumRows(); int numCols = dailyPnl.getNumCols(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); String dateString = String.format("Date (%s)", formattedDate.trim()); StringBuilder pnlString = new StringBuilder(); for (int col = 2; col<=numCols;col++) { Double pnl = dailyPnl.getDouble(col, row); pnlString.append(String.format("%s(%f) ", dailyPnl.getColTitle(col), pnl)); } OConsole.oprint(String.format("%s %s%n", dateString, pnlString)); } } } } private Table getAdditionalCosts() throws OException { Table additionalCosts = new Table("Additional Costs"); additionalCosts.addCol("side", COL_TYPE_ENUM.COL_INT); additionalCosts.addCol("cost", COL_TYPE_ENUM.COL_DOUBLE); addAdditionalCost(additionalCosts, 1, 100.001); addAdditionalCost(additionalCosts, 3, -100.001); addAdditionalCost(additionalCosts, 5, 1000.0001); addAdditionalCost(additionalCosts, 7, -1000.0001); return additionalCosts; } private void addAdditionalCost(Table additionalCosts, int side, double cost) throws OException { int row = additionalCosts.addRow(); additionalCosts.setInt(1, row, side); additionalCosts.setDouble(2, row, cost); } }

### `getDeliveryEventField`

```java
public java.lang.String getDeliveryEventField( DELIVERY_EVENT_FIELD field, int event_index) throws OException
```

Given the field and index, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the delivery event.
- event_index - The index of the delivery event.

**Returns:** The string value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, 1); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, 1); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, 1); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, 1); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }

### `getDeliveryEventFieldInt`

```java
public int getDeliveryEventFieldInt( DELIVERY_EVENT_FIELD field, int event_index) throws OException
```

Given the field and index, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the delivery event.
- event_index - The index of the delivery event.

**Returns:** The int value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, 1); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, 1); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, 1); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, 1); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }

### `getDeliveryEventFieldDouble`

```java
public double getDeliveryEventFieldDouble( DELIVERY_EVENT_FIELD field, int event_index) throws OException
```

Given the field and index, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the delivery event.
- event_index - The index of the delivery event.

**Returns:** The double value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, 1); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, 1); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, 1); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, 1); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }

### `getDeliveryEventCount`

```java
public int getDeliveryEventCount() throws OException
```

Gets the delivery event count. MINIMUM_SYSTEM_VERSION: V23

**Returns:** The number of delivery events. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int count = parcel.getDeliveryEventCount(); OConsole.print(String.format("%nParcel ID %d has %d Delivery Events", parcelId, count)); } } }

### `getDeliveryEventDate`

```java
public java.lang.String getDeliveryEventDate(java.lang.String event_type) throws OException
```

Finds the event by source Schedule Line if parcel is not scheduled or Nomination for scheduled and event type, and return the event date. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.

**Returns:** The string value of the delivery event date. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventDate

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate("B/L"); int date = parcel.getDeliveryEventDateInt("B/L"); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }

### `getDeliveryEventDate`

```java
public java.lang.String getDeliveryEventDate(java.lang.String event_type, int ticket_index) throws OException
```

Finds the event by source Delivery Ticket and event type, and return the event date. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.
- ticket_index - The index of the ticket to use as the delivery event's source.

**Returns:** The string value of the delivery event date. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventDate

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate("B/L", 0); int date = parcel.getDeliveryEventDateInt("B/L", 0); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }

### `getDeliveryEventDate`

```java
public java.lang.String getDeliveryEventDate(int event_type_id) throws OException
```

Finds the event by source Schedule Line if parcel is not scheduled or Nomination for scheduled and event type, and return the event date. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.

**Returns:** The int value of the delivery event date in julian date. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventDateById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate(1); int date = parcel.getDeliveryEventDateInt(1); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }

### `getDeliveryEventDate`

```java
public java.lang.String getDeliveryEventDate(int event_type_id, int ticket_index) throws OException
```

Finds the event by source Delivery Ticket and event type, and return the event date. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.
- ticket_index - The index of the ticket to use as the delivery event's source.

**Returns:** The int value of the delivery event date in julian date. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventDateById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate(1, 0); int date = parcel.getDeliveryEventDateInt(1, 0); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }

### `getDeliveryEventDateInt`

```java
public int getDeliveryEventDateInt(java.lang.String event_type) throws OException
```

Finds the event by source Schedule Line if parcel is not scheduled or Nomination for scheduled and event type, and return the event date. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.

**Returns:** The int value of the delivery event date in julian date. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventDateInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate("B/L"); int date = parcel.getDeliveryEventDateInt("B/L"); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }

### `getDeliveryEventDateInt`

```java
public int getDeliveryEventDateInt(java.lang.String event_type, int ticket_index) throws OException
```

Finds the event by source Delivery Ticket and event type, and return the event date. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.
- ticket_index - The index of the ticket to use as the delivery event's source.

**Returns:** The int value of the delivery event date in julian date. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventDateInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate("B/L", 0); int date = parcel.getDeliveryEventDateInt("B/L", 0); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }

### `getDeliveryEventDateInt`

```java
public int getDeliveryEventDateInt(int event_type_id) throws OException
```

Finds the event by source Schedule Line if parcel is not scheduled or Nomination for scheduled and event type, and return the event date. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.

**Returns:** The int value of the delivery event date in julian date. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventDateIntById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate(1); int date = parcel.getDeliveryEventDateInt(1); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }

### `getDeliveryEventDateInt`

```java
public int getDeliveryEventDateInt(int event_type_id, int ticket_index) throws OException
```

Finds the event by source Delivery Ticket and event type, and return the event date. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.
- ticket_index - The index of the ticket to use as the delivery event's source.

**Returns:** The int value of the delivery event date in julian date. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventDateIntById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate(1, 0); int date = parcel.getDeliveryEventDateInt(1, 0); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }

### `getDeliveryEventIndex`

```java
public int getDeliveryEventIndex(java.lang.String event_type) throws OException
```

Finds the event by source Schedule Line if parcel is not scheduled or Nomination for scheduled and event type, and return the event index. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventIndex

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int eventIndex = parcel.getDeliveryEventIndex("B/L"); String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, eventIndex); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, eventIndex); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, eventIndex); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, eventIndex); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }

### `getDeliveryEventIndex`

```java
public int getDeliveryEventIndex(java.lang.String event_type, int ticket_index) throws OException
```

Finds the event by source Delivery Ticket and event type, and return the event index. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.
- ticket_index - The index of the ticket to use as the delivery event's source.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventIndex

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int eventIndex = parcel.getDeliveryEventIndex("B/L", 0); String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, eventIndex); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, eventIndex); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, eventIndex); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, eventIndex); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }

### `getDeliveryEventIndex`

```java
public int getDeliveryEventIndex(int event_type_id) throws OException
```

Finds the event by source Schedule Line if parcel is not scheduled or Nomination for scheduled and event type id, and return the event index. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventIndexById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int eventIndex = parcel.getDeliveryEventIndex(1); String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, eventIndex); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, eventIndex); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, eventIndex); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, eventIndex); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }

### `getDeliveryEventIndex`

```java
public int getDeliveryEventIndex(int event_type_id, int ticket_index) throws OException
```

Finds the event by source Delivery Ticket and event type id, and return the event index. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.
- ticket_index - The index of the ticket to use as the delivery event's source.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryEventIndexById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int eventIndex = parcel.getDeliveryEventIndex(1, 0); String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, eventIndex); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, eventIndex); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, eventIndex); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, eventIndex); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }

### `setDeliveryEventField`

```java
public OLF_RETURN_CODE setDeliveryEventField( DELIVERY_EVENT_FIELD field, java.lang.String value, int event_index) throws OException
```

Given the field and index, sets the delivery event's field value. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the delivery event.
- value - The value to set it to.
- event_index - The index of the delivery event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_PARCELF_SetDeliveryEventField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); tran.saveIncremental(); } } }

### `setDeliveryEventDate`

```java
public OLF_RETURN_CODE setDeliveryEventDate(java.lang.String event_type, java.lang.String date) throws OException
```

Given the event type, sets the delivery event date. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.
- date - The date to set it to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_PARCELF_SetDeliveryEventDate

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventDate("COD", "12/1/2011"); tran.saveIncremental(); } } }

### `setDeliveryEventDate`

```java
public OLF_RETURN_CODE setDeliveryEventDate(int event_type_id, java.lang.String date) throws OException
```

Given the event type, sets the delivery event date. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.
- date - The date to set it to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_PARCELF_SetDeliveryEventDateById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventDate(20001, "12/1/2011"); tran.saveIncremental(); } } }

### `setDeliveryEventDate`

```java
public OLF_RETURN_CODE setDeliveryEventDate(java.lang.String event_type, int date) throws OException
```

Given the event type, sets the delivery event date. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.
- date - The date to set it to using julian date.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_PARCELF_SetDeliveryEventDateInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventDate("COD", 40877); tran.saveIncremental(); } } }

### `setDeliveryEventDate`

```java
public OLF_RETURN_CODE setDeliveryEventDate(int event_type_id, int date) throws OException
```

Given the event type, sets the delivery event date. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.
- date - The date to set it to using julian date.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_PARCELF_SetDeliveryEventDateIntById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventDate(20001, 40877); tran.saveIncremental(); } } }

### `setDeliveryEventType`

```java
public OLF_RETURN_CODE setDeliveryEventType(java.lang.String event_type, java.lang.String new_event_type) throws OException
```

Updates the event type on an existing delivery event. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.
- new_event_type - The new event type to set on the event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_PARCELF_SetDeliveryEventType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventType("B/L", "COD"); tran.saveIncremental(); } } }

### `setDeliveryEventType`

```java
public OLF_RETURN_CODE setDeliveryEventType(int event_type_id, int new_event_type_id) throws OException
```

Updates the event type on an existing delivery event. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.
- new_event_type_id - The new event type id to set on the event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_PARCELF_SetDeliveryEventTypeIdById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventType(1, 20001); tran.saveIncremental(); } } }

### `addDeliveryEvent`

```java
public int addDeliveryEvent() throws OException
```

Adds the delivery event. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addDeliveryEvent(); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, "COD", index); parcel.setDeliveryEventDate("COD", "12/1/2011"); tran.saveIncremental(); } } }

### `addOrUpdateDeliveryEvent`

```java
public int addOrUpdateDeliveryEvent(java.lang.String event_type, java.lang.String date) throws OException
```

Given the event type, sets the delivery event date. If no event with event type is found, it will be added first. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.
- date - The date to set it to.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddOrUpdateDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdateDeliveryEvent("COD", "12/1/2011"); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SYMDATE, "1m", index); tran.saveIncremental(); } } }

### `addOrUpdateDeliveryEvent`

```java
public int addOrUpdateDeliveryEvent(int event_type_id, java.lang.String date) throws OException
```

Given the event type, sets the delivery event date. If no event with event type is found, it will be added first. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.
- date - The date to set it to.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddOrUpdateDeliveryEventById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdateDeliveryEvent(20001, "12/1/2011"); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SYMDATE, "1m", index); tran.saveIncremental(); } } }

### `addOrUpdateDeliveryEvent`

```java
public int addOrUpdateDeliveryEvent(java.lang.String event_type, int date) throws OException
```

Given the event type, sets the delivery event date. If no event with event type is found, it will be added first. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.
- date - The date to set it to using julian date.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddOrUpdateDeliveryEventInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdateDeliveryEvent("COD", 40877); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SYMDATE, "1m", index); tran.saveIncremental(); } } }

### `addOrUpdateDeliveryEvent`

```java
public int addOrUpdateDeliveryEvent(int event_type_id, int date) throws OException
```

Given the event type, sets the delivery event date. If no event with event type is found, it will be added first. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.
- date - The date to set it to using julian date.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddOrUpdateDeliveryEventIntById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdateDeliveryEvent(20001, 40877); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SYMDATE, "1m", index); tran.saveIncremental(); } } }

### `deleteDeliveryEvent`

```java
public OLF_RETURN_CODE deleteDeliveryEvent(int event_index) throws OException
```

Deletes the delivery event. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_index - The index of the delivery event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_DeleteDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deleteDeliveryEvent(1); tran.saveIncremental(); } } }

### `deleteDeliveryEventByType`

```java
public OLF_RETURN_CODE deleteDeliveryEventByType(java.lang.String event_type) throws OException
```

Deletes the delivery event. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type - The event type of the delivery event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_DeleteDeliveryEventByType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deleteDeliveryEventByType("COD"); tran.saveIncremental(); } } }

### `deleteDeliveryEventByType`

```java
public OLF_RETURN_CODE deleteDeliveryEventByType(int event_type_id) throws OException
```

Deletes the delivery event. Note: Only delivery events on an unscheduled parcel can be updated. Delivery events on a scheduled parcel should be managed using BulkNomManager. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_type_id - The event type id of the delivery event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_DeleteDeliveryEventByTypeById

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deleteDeliveryEventByType(20001); tran.saveIncremental(); } } }

### `getPlannedMeasureIndex`

```java
public int getPlannedMeasureIndex(java.lang.String measure_type) throws OException
```

Finds the planned measure for the parcel by measure type, and returns the index of the measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.

**Returns:** The index of the planned measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureIndex

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); String type = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel id: %d, Planned Measure: %s", parcelId, type)); } } }

### `getPlannedMeasureIndex`

```java
public int getPlannedMeasureIndex(int measure_type_id) throws OException
```

Finds the planned measure for the parcel by measure type, and returns the index of the measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.

**Returns:** The index of the planned measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureIndexByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); int measureTypeInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); measureIndex = parcel.getPlannedMeasureIndex(measureTypeInt); String measureTypeStr = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s", parcelId, measureTypeStr)); } } }

### `getPlannedMeasureCount`

```java
public int getPlannedMeasureCount() throws OException
```

Gets the planned measure count. MINIMUM_SYSTEM_VERSION: V23

**Returns:** The number of planned measures. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int count = parcel.getPlannedMeasureCount(); OConsole.print(String.format("%nParcel ID %d has %d Planned Measures", parcelId, count)); } } }

### `getPlannedMeasureField`

```java
public java.lang.String getPlannedMeasureField( PLANNED_MEASURE_FIELD field, int measure_index) throws OException
```

Given the field and index, gets the planned measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the planned measure.
- measure_index - The index of the planned measure.

**Returns:** The string value of the given planned measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); String type = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s", parcelId, type)); } } }

### `getPlannedMeasureFieldInt`

```java
public int getPlannedMeasureFieldInt( PLANNED_MEASURE_FIELD field, int measure_index) throws OException
```

Given the field and index, gets the planned measure's field value as an integer. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the planned measure.
- measure_index - The index of the planned measure.

**Returns:** The int value of the given planned measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); String type = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure as an integer: %d.", parcelId, type, typeAsInt)); } } }

### `getPlannedMeasureFieldDouble`

```java
public double getPlannedMeasureFieldDouble( PLANNED_MEASURE_FIELD field, int measure_index) throws OException
```

Given the field and index, gets the planned measure's field value as a double. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the planned measure.
- measure_index - The index of the planned measure.

**Returns:** The double value of the given planned measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); String type = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); double measureLowerValue = parcel.getPlannedMeasureFieldDouble(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_LOWER_VALUE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure lower value: %f.", parcelId, type, measureLowerValue)); } } }

### `getPlannedMeasureUnit`

```java
public java.lang.String getPlannedMeasureUnit(java.lang.String measure_type) throws OException
```

Given the measurement type gets the planned measure's unit. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.

**Returns:** The string value of the planned measure's unit. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureUnit

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit: %s.", parcelId, measure, unit)); } } }

### `getPlannedMeasureUnit`

```java
public java.lang.String getPlannedMeasureUnit(int measure_type_id) throws OException
```

Given the measurement type gets the planned measure's unit. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.

**Returns:** The string value of the planned measure's unit. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureUnitByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); String unit = parcel.getPlannedMeasureUnit(typeAsInt); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit: %s.", parcelId, measure, unit)); } } }

### `getPlannedMeasureUnitInt`

```java
public int getPlannedMeasureUnitInt(java.lang.String measure_type) throws OException
```

Given the measurement type gets the planned measure's unit. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.

**Returns:** The int value of the planned measure's unit. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureUnitInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); int unitAsInt = parcel.getPlannedMeasureUnitInt(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit: (%s,%d).", parcelId, measure, unit, unitAsInt)); } } }

### `getPlannedMeasureUnitInt`

```java
public int getPlannedMeasureUnitInt(int measure_type_id) throws OException
```

Given the measurement type gets the planned measure's unit. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.

**Returns:** The int value of the planned measure's unit. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureUnitIntByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); int unitAsInt = parcel.getPlannedMeasureUnitInt(typeAsInt); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit: (%s,%d).", parcelId, measure, unit, unitAsInt)); } } }

### `getPlannedMeasureValue`

```java
public double getPlannedMeasureValue(java.lang.String measure_type) throws OException
```

Given the measurement type gets the planned measure's lower value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.

**Returns:** The double value of the planned measure's lower value. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureValue

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); double measureValue = parcel.getPlannedMeasureValue(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure Value:%f unit:%s.", parcelId, measure, measureValue, unit)); } } }

### `getPlannedMeasureValue`

```java
public double getPlannedMeasureValue(int measure_type_id) throws OException
```

Given the measurement type gets the planned measure's lower value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.

**Returns:** The double value of the planned measure's lower value. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetPlannedMeasureValueByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); double measureValue = parcel.getPlannedMeasureValue(typeAsInt); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure Value:%f unit:%s.", parcelId, measure, measureValue, unit)); } } }

### `setPlannedMeasureField`

```java
public OLF_RETURN_CODE setPlannedMeasureField( PLANNED_MEASURE_FIELD field, java.lang.String value, int measure_index) throws OException
```

Given the index of the planned measure set the field to the specified value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field (PLANNED_MEASURE_FIELD) of the planned measure to be set.
- value - The value to set the planned measure's field to.
- measure_index - The index of the planned measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs setting the field.

**AvsFunction:** SCRIPT_PARCELF_SetPlannedMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; int measureIndex = parcel.getPlannedMeasureIndex(measure); String newMeasureValue = "2.2"; parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_LOWER_VALUE, newMeasureValue, measureIndex); double measureValue = parcel.getPlannedMeasureFieldDouble(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_LOWER_VALUE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, mlanned measure value to set:%s planned measure value after update:%f.", parcelId, measure, newMeasureValue, measureValue)); } } }

### `setPlannedMeasureUnit`

```java
public OLF_RETURN_CODE setPlannedMeasureUnit(java.lang.String measure_type, java.lang.String unit) throws OException
```

Given the measurement type of the planned measure set the measure's unit to the specified value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.
- unit - The value to set the planned measure's unit to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs setting the unit.

**AvsFunction:** SCRIPT_PARCELF_SetPlannedMeasureUnit

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String newMeasureUnit = "NewUnit"; String oldMeasureUnit = parcel.getPlannedMeasureUnit(measure); parcel.setPlannedMeasureUnit(measure, newMeasureUnit); String measureUnit = parcel.getPlannedMeasureUnit(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit before:%s and after:%s.", parcelId, measure, oldMeasureUnit, measureUnit)); } } }

### `setPlannedMeasureUnit`

```java
public OLF_RETURN_CODE setPlannedMeasureUnit(int measure_type_id, int unit_id) throws OException
```

Given the measurement type of the planned measure set the measure's unit to the specified value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.
- unit_id - The value to set the planned measure's unit to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs setting the unit.

**AvsFunction:** SCRIPT_PARCELF_SetPlannedMeasureUnitByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); int newUnitID = Ref.getValue(SHM_USR_TABLES_ENUM.UNIT_DISPLAY_TABLE, "NewUnit"); String oldMeasureUnitStr = parcel.getPlannedMeasureUnit(measure); parcel.setPlannedMeasureUnit(typeAsInt, newUnitID); String measureUnit = parcel.getPlannedMeasureUnit(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit before:%s and after:%s.", parcelId, measure, oldMeasureUnitStr, measureUnit)); } } }

### `setPlannedMeasureValue`

```java
public OLF_RETURN_CODE setPlannedMeasureValue(java.lang.String measure_type, double value) throws OException
```

Given the measurement type of the planned measure set the measure's lower value to the specified value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.
- value - The value to set the planned measure to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs setting the measure's value.

**AvsFunction:** SCRIPT_PARCELF_SetPlannedMeasureValue

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; double newMeasureValue = 2.2; double oldMeasureValue = parcel.getPlannedMeasureValue(measure); parcel.setPlannedMeasureValue(measure, newMeasureValue); double measureValue = parcel.getPlannedMeasureValue(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure value before:%f and after:%f.", parcelId, measure, oldMeasureValue, measureValue)); } } }

### `setPlannedMeasureValue`

```java
public OLF_RETURN_CODE setPlannedMeasureValue(int measure_type_id, double value) throws OException
```

Given the measurement type of the planned measure set the measure's lower value to the specified value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.
- value - The value to set the planned measure's value to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs setting the measure's value.

**AvsFunction:** SCRIPT_PARCELF_SetPlannedMeasureValueByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); double newMeasureValue = 2.2; double oldMeasureValue = parcel.getPlannedMeasureValue(measure); parcel.setPlannedMeasureValue(typeAsInt, newMeasureValue); double measureValue = parcel.getPlannedMeasureValue(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure value before:%f and after:%f.", parcelId, measure, oldMeasureValue, measureValue)); } } }

### `setPlannedMeasureType`

```java
public OLF_RETURN_CODE setPlannedMeasureType(java.lang.String measure_type, java.lang.String new_measure_type) throws OException
```

Given the measurement type of the planned measure change the measurement type to the specified value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.
- new_measure_type - The value to change the planned measure's measurement type to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs setting the measurement type.

**AvsFunction:** SCRIPT_PARCELF_SetPlannedMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasureA"; String newMeasure = "TestMeasureB"; parcel.setPlannedMeasureType(measure, newMeasure); int measureIndex = parcel.getPlannedMeasureIndex(newMeasure); String newMeasureType = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure type before:%s and after:%s.", parcelId, measure, newMeasureType)); } } }

### `setPlannedMeasureType`

```java
public OLF_RETURN_CODE setPlannedMeasureType(int measure_type_id, int new_measure_type_id) throws OException
```

Given the measurement type of the planned measure change the measurement type to the specified value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.
- new_measure_type_id - The value to change the planned measure's measurement type to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs setting the measurement type.

**AvsFunction:** SCRIPT_PARCELF_SetPlannedMeasureTypeByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String oldMeasure = "TestMeasureA"; int newMeasureTypeAsInt = Ref.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, "TestMeasureB"); int measureIndex = parcel.getPlannedMeasureIndex(oldMeasure); int currentMeasuretypeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); parcel.setPlannedMeasureType(currentMeasuretypeAsInt, newMeasureTypeAsInt); String newMeasureType = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure type before:%s and after:%s.", parcelId, oldMeasure, newMeasureType)); } } }

### `addPlannedMeasure`

```java
public int addPlannedMeasure() throws OException
```

Adds a planned measure. MINIMUM_SYSTEM_VERSION: V23

**Returns:** The index of the planned measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddPlannedMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addPlannedMeasure(); parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, "TestMeasureType", index); parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_UNIT, "TestUnit", index); parcel.setPlannedMeasureValue("TestMeasureType", 0.5); tran.saveIncremental(); } } }

### `addOrUpdatePlannedMeasure`

```java
public int addOrUpdatePlannedMeasure(java.lang.String measure_type, java.lang.String unit, double value) throws OException
```

Given the measure type, sets the unit and value of the planned measure. If no planned measure with the specified measure type is found, it will be added first. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.
- unit - The value to set the planned measure's unit to.
- value - The value to set the planned measure's value to.

**Returns:** The index of the planned measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddOrUpdatePlannedMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdatePlannedMeasure("TestMeasureType", "TestUnit", 0.5); parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_COMMENT, "This is a test", index); tran.saveIncremental(); } } }

### `addOrUpdatePlannedMeasure`

```java
public int addOrUpdatePlannedMeasure(int measure_type_id, int unit_id, double value) throws OException
```

Given the measure type, sets the unit and value of the planned measure. If no planned measure with the specified measure type is found, it will be added first. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.
- unit_id - The value to set the planned measure's unit to.
- value - The value to set the planned measure's value to.

**Returns:** The index of the planned measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddOrUpdatePlannedMeasureByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureTypeId = Ref.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, "TestMeasure"); int measureUnitId = Ref.getValue(SHM_USR_TABLES_ENUM.UNIT_DISPLAY_TABLE, "TestUnit"); int index = parcel.addOrUpdatePlannedMeasure(measureTypeId, measureUnitId, 0.5); parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_COMMENT, "This is a test", index); tran.saveIncremental(); } } }

### `deletePlannedMeasure`

```java
public OLF_RETURN_CODE deletePlannedMeasure(int event_index) throws OException
```

Deletes the planned measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- event_index - The index of the planned measure to delete.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_DeletePlannedMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deletePlannedMeasure(1); tran.saveIncremental(); } } }

### `deletePlannedMeasureByType`

```java
public OLF_RETURN_CODE deletePlannedMeasureByType(java.lang.String measure_type) throws OException
```

Deletes the planned measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type of the planned measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_DeletePlannedMeasureByMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deletePlannedMeasureByType("TestMeasureType"); tran.saveIncremental(); } } }

### `deletePlannedMeasureByType`

```java
public OLF_RETURN_CODE deletePlannedMeasureByType(int measure_type_id) throws OException
```

Deletes the planned measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The measure type id of the planned measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_DeletePlannedMeasureByIntMeasureType

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureTypeId = Ref.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, "TestMeasure"); parcel.deletePlannedMeasureByType(measureTypeId); tran.saveIncremental(); } } }

### `getObservedMeasureField`

```java
public java.lang.String getObservedMeasureField( OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the field, the delivery ticket index and the observed measure index, gets the observed measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the observed measure.
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_index - The index of the observed measure.

**Returns:** The string value of the given observed measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureFieldByIndex

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.OBSERVED_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; int measureIndex = 8; String value = parcel.getObservedMeasureField(OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_VALUE, ticketIndex, measureIndex); OConsole.oprint(String.format("Value = %s%n", value)); } } }

### `getObservedMeasureIndex`

```java
public int getObservedMeasureIndex(int ticket_index, java.lang.String measure_type) throws OException
```

Retrieve the index of the observed measure with the given delivery ticket index and measure type. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_type - The measure type.

**Returns:** The index of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureIndexByTypeName

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Ash4444"; int measureIndex = parcel.getObservedMeasureIndex(ticketIndex, measureType); OConsole.oprint(String.format("Index = %d%n", measureIndex)); } } }

### `getObservedMeasureIndex`

```java
public int getObservedMeasureIndex(int ticket_index, int measure_type_id) throws OException
```

Retrieve the index of the observed measure with the given delivery ticket index and measure type id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_type_id - The id of the measure type.

**Returns:** The index of the given measure type id. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureIndexByTypeId

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Ash4444"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); int measureIndex = parcel.getObservedMeasureIndex(ticketIndex, measureTypeId); OConsole.oprint(String.format("Index = %d%n", measureIndex)); } } }

### `getObservedMeasureCount`

```java
public int getObservedMeasureCount(int ticket_index) throws OException
```

Given the delivery ticket index, get the measure count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.

**Returns:** The number of observed measures. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; int measureCount = parcel.getObservedMeasureCount(ticketIndex); OConsole.oprint(String.format("Measure Count = %d%n", measureCount)); } } }

### `getObservedMeasureUnitInt`

```java
public int getObservedMeasureUnitInt(int ticket_index, int measure_type_id) throws OException
```

Retrieve the unit of the observed measure with the given delivery ticket index and measure type id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_type_id - The id of the measure type.

**Returns:** The int unit of the given measure type id. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureUnitByTypeIdInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Flash Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); int unitId = parcel.getObservedMeasureUnitInt(ticketIndex, measureTypeId); OConsole.oprint(String.format("Unit = %s%n", RefBase.getShortName(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, unitId))); } } }

### `getObservedMeasureUnitInt`

```java
public int getObservedMeasureUnitInt(int ticket_index, java.lang.String measure_type) throws OException
```

Retrieve the unit of the observed measure with the given delivery ticket index and measure type. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_type - The measure type.

**Returns:** The int unit of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureUnitByTypeNameInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Flash Point"; int unitId = parcel.getObservedMeasureUnitInt(ticketIndex, measureType); OConsole.oprint(String.format("Unit = %s%n", RefBase.getShortName(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, unitId))); } } }

### `getObservedMeasureValue`

```java
public double getObservedMeasureValue(int ticket_index, int measure_type_id) throws OException
```

Retrieve the value of the observed measure with the given delivery ticket index and measure type id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_type_id - The id of the measure type.

**Returns:** The value of the given measure type id. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureValueByTypeId

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Ash4444"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); double value = parcel.getObservedMeasureValue(ticketIndex, measureTypeId); OConsole.oprint(String.format("Value = %f%n", value)); } } }

### `getObservedMeasureValue`

```java
public double getObservedMeasureValue(int ticket_index, java.lang.String measure_type) throws OException
```

Retrieve the value of the observed measure with the given delivery ticket index and measure type. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_type - The measure type.

**Returns:** The value of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureValueByTypeName

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Ash4444"; double value = parcel.getObservedMeasureValue(ticketIndex, measureType); OConsole.oprint(String.format("Value = %f%n", value)); } } }

### `getObservedMeasureFieldInt`

```java
public int getObservedMeasureFieldInt( OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the field, the delivery ticket index and the observed measure index, gets the observed measure's field value as an int. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the observed measure.
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_index - The index of the observed measure.

**Returns:** The int value of the given observed measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureFieldByIndexInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.OBSERVED_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; int measureIndex = 8; int value = parcel.getObservedMeasureFieldInt(OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_UNIT, ticketIndex, measureIndex); OConsole.oprint(String.format("Value = %d%n", value)); } } }

### `getObservedMeasureFieldDouble`

```java
public double getObservedMeasureFieldDouble( OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the field, the delivery ticket index and the observed measure index, gets the observed measure's field value as a double. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the observed measure.
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_index - The index of the observed measure.

**Returns:** The double value of the given observed measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureFieldByIndexDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.OBSERVED_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; int measureIndex = 8; double value = parcel.getObservedMeasureFieldDouble(OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_VALUE, ticketIndex, measureIndex); OConsole.oprint(String.format("Value = %f%n", value)); } } }

### `getObservedMeasureUnit`

```java
public java.lang.String getObservedMeasureUnit(int ticket_index, int measure_type_id) throws OException
```

Retrieve the unit of the observed measure with the given delivery ticket index and measure type id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_type_id - The id of the measure type.

**Returns:** The string unit of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureUnitByTypeId

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Flash Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); String unit = parcel.getObservedMeasureUnit(ticketIndex, measureTypeId); OConsole.oprint(String.format("Unit = %s%n", unit)); } } }

### `getObservedMeasureUnit`

```java
public java.lang.String getObservedMeasureUnit(int ticket_index, java.lang.String measure_type) throws OException
```

Retrieve the unit of the observed measure with the given delivery ticket index and measure type. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- ticket_index - The index of the delivery ticket the observed measure is on.
- measure_type - The measure type.

**Returns:** The string unit of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetObservedMeasureUnitByTypeName

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Flash Point"; String unit = parcel.getObservedMeasureUnit(ticketIndex, measureType); OConsole.oprint(String.format("Unit = %s%n", unit)); } } }

### `getDeliveryTicketCount`

```java
public int getDeliveryTicketCount() throws OException
```

Returns the number of delivery tickets for the parcel MINIMUM_SYSTEM_VERSION: V23

**Returns:** The number of delivery tickets for the parcel. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCEL_GetDeliveryTicketCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 476914; int deliveryId = 291866; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcelByDeliveryID(tran, deliveryId);) { int numTickets = parcel.getDeliveryTicketCount(); int ticketIndex = parcel.getInvoiceDeliveryTicketIndex(); String strTicketDate = parcel.getDeliveryTicketField(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_DELIVERY_DATE, ticketIndex); int unitId = parcel.getDeliveryTicketFieldInt(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, ticketIndex); double dVolume = parcel.getDeliveryTicketFieldDouble(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, ticketIndex); String infoValue = parcel.getDeliveryTicketInfoField("Inspector", ticketIndex); OConsole.oprint(String.format("Found %d tickets on Parcel, Invoice Ticket is at Index %d, Date %s, Volume %.2f, Unit = %d, Inspected by '%s'%n", numTickets, ticketIndex, strTicketDate, dVolume, unitId, infoValue)); } } }

### `getDeliveryTicketField`

```java
public java.lang.String getDeliveryTicketField( DELIVERY_TICKET_FIELD field, int ticket_index) throws OException
```

Given the field and index, gets the delivery ticket's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the delivery ticket.
- ticket_index - The index of the delivery ticket.

**Returns:** The string value of the given Delivery Ticket field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryTicketField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 476914; int deliveryId = 291866; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcelByDeliveryID(tran, deliveryId);) { int numTickets = parcel.getDeliveryTicketCount(); int ticketIndex = parcel.getInvoiceDeliveryTicketIndex(); String strTicketDate = parcel.getDeliveryTicketField(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_DELIVERY_DATE, ticketIndex); int unitId = parcel.getDeliveryTicketFieldInt(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, ticketIndex); double dVolume = parcel.getDeliveryTicketFieldDouble(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, ticketIndex); String infoValue = parcel.getDeliveryTicketInfoField("Inspector", ticketIndex); OConsole.oprint(String.format("Found %d tickets on Parcel, Invoice Ticket is at Index %d, Date %s, Volume %.2f, Unit = %d, Inspected by '%s'%n", numTickets, ticketIndex, strTicketDate, dVolume, unitId, infoValue)); } } }

### `getDeliveryTicketFieldInt`

```java
public int getDeliveryTicketFieldInt( DELIVERY_TICKET_FIELD field, int ticket_index) throws OException
```

Given the field and index, gets the delivery ticket's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the delivery ticket.
- ticket_index - The index of the delivery ticket.

**Returns:** The int value of the given Delivery Ticket field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryTicketFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 476914; int deliveryId = 291866; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcelByDeliveryID(tran, deliveryId);) { int numTickets = parcel.getDeliveryTicketCount(); int ticketIndex = parcel.getInvoiceDeliveryTicketIndex(); String strTicketDate = parcel.getDeliveryTicketField(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_DELIVERY_DATE, ticketIndex); int unitId = parcel.getDeliveryTicketFieldInt(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, ticketIndex); double dVolume = parcel.getDeliveryTicketFieldDouble(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, ticketIndex); String infoValue = parcel.getDeliveryTicketInfoField("Inspector", ticketIndex); OConsole.oprint(String.format("Found %d tickets on Parcel, Invoice Ticket is at Index %d, Date %s, Volume %.2f, Unit = %d, Inspected by '%s'%n", numTickets, ticketIndex, strTicketDate, dVolume, unitId, infoValue)); } } }

### `getDeliveryTicketFieldDouble`

```java
public double getDeliveryTicketFieldDouble( DELIVERY_TICKET_FIELD field, int ticket_index) throws OException
```

Given the field and index, gets the delivery ticket's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the delivery ticket.
- ticket_index - The index of the delivery ticket.

**Returns:** The double value of the given Delivery Ticket field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryTicketFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 476914; int deliveryId = 291866; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcelByDeliveryID(tran, deliveryId);) { int numTickets = parcel.getDeliveryTicketCount(); int ticketIndex = parcel.getInvoiceDeliveryTicketIndex(); String strTicketDate = parcel.getDeliveryTicketField(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_DELIVERY_DATE, ticketIndex); int unitId = parcel.getDeliveryTicketFieldInt(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, ticketIndex); double dVolume = parcel.getDeliveryTicketFieldDouble(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, ticketIndex); String infoValue = parcel.getDeliveryTicketInfoField("Inspector", ticketIndex); OConsole.oprint(String.format("Found %d tickets on Parcel, Invoice Ticket is at Index %d, Date %s, Volume %.2f, Unit = %d, Inspected by '%s'%n", numTickets, ticketIndex, strTicketDate, dVolume, unitId, infoValue)); } } }

### `getDeliveryTicketInfoField`

```java
public java.lang.String getDeliveryTicketInfoField(java.lang.String info_name, int ticket_index) throws OException
```

Given the ticket info field name and ticket index, gets the value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- info_name - The ticket info field name whose value is being retrieved.
- ticket_index - The index of the delivery ticket.

**Returns:** The String value of the given Delivery Ticket Info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetDeliveryTicketInfoValue

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 476914; int deliveryId = 291866; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcelByDeliveryID(tran, deliveryId);) { int numTickets = parcel.getDeliveryTicketCount(); int ticketIndex = parcel.getInvoiceDeliveryTicketIndex(); String strTicketDate = parcel.getDeliveryTicketField(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_DELIVERY_DATE, ticketIndex); int unitId = parcel.getDeliveryTicketFieldInt(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, ticketIndex); double dVolume = parcel.getDeliveryTicketFieldDouble(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, ticketIndex); String infoValue = parcel.getDeliveryTicketInfoField("Inspector", ticketIndex); OConsole.oprint(String.format("Found %d tickets on Parcel, Invoice Ticket is at Index %d, Date %s, Volume %.2f, Unit = %d, Inspected by '%s'%n", numTickets, ticketIndex, strTicketDate, dVolume, unitId, infoValue)); } } }

### `getInvoiceDeliveryTicketIndex`

```java
public int getInvoiceDeliveryTicketIndex() throws OException
```

Returns the index of delivery ticket for the parcel which is used for valuation. If multiple invoice tickets are present, the first one will be returned. MINIMUM_SYSTEM_VERSION: V23

**Returns:** The index of the Delivery Ticket for the parcel which has 'Actual Flag' set to 'Yes'. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetInvoiceDeliveryTicketIndex

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 476914; int deliveryId = 291866; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcelByDeliveryID(tran, deliveryId);) { int numTickets = parcel.getDeliveryTicketCount(); int ticketIndex = parcel.getInvoiceDeliveryTicketIndex(); String strTicketDate = parcel.getDeliveryTicketField(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_DELIVERY_DATE, ticketIndex); int unitId = parcel.getDeliveryTicketFieldInt(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, ticketIndex); double dVolume = parcel.getDeliveryTicketFieldDouble(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, ticketIndex); String infoValue = parcel.getDeliveryTicketInfoField("Inspector", ticketIndex); OConsole.oprint(String.format("Found %d tickets on Parcel, Invoice Ticket is at Index %d, Date %s, Volume %.2f, Unit = %d, Inspected by '%s'%n", numTickets, ticketIndex, strTicketDate, dVolume, unitId, infoValue)); } } }

### `getNominationMeasureField`

```java
public java.lang.String getNominationMeasureField( NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the field and the nomination measure index, gets the nomination measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the nomination measure.
- measure_index - The index of the nomination measure.

**Returns:** The string value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.NOMINATION_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int measureIndex = 6; String value = parcel.getNominationMeasureField(NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("Value = %s%n", value)); } } }

### `getNominationMeasureFieldInt`

```java
public int getNominationMeasureFieldInt( NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the field and the nomination measure index, gets the nomination measure's field value as an int. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the nomination measure.
- measure_index - The index of the nomination measure.

**Returns:** The int value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.NOMINATION_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int measureIndex = 6; int value = parcel.getNominationMeasureFieldInt(NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_UNIT, measureIndex); OConsole.print(String.format("Value = %d%n", value)); } } }

### `getNominationMeasureFieldDouble`

```java
public double getNominationMeasureFieldDouble( NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the field and the nomination measure index, gets the nomination measure's field value as a double. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the nomination measure.
- measure_index - The index of the nomination measure.

**Returns:** The double value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.NOMINATION_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int measureIndex = 6; double value = parcel.getNominationMeasureFieldDouble(NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, measureIndex); OConsole.print(String.format("Value = %f%n", value)); } } }

### `getNominationMeasureCount`

```java
public int getNominationMeasureCount() throws OException
```

Get the measure count. MINIMUM_SYSTEM_VERSION: V23

**Returns:** The number of nomination measures. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int measureCount = parcel.getNominationMeasureCount(); OConsole.print(String.format("Measure Count = %d%n", measureCount)); } } }

### `getNominationMeasureUnit`

```java
public java.lang.String getNominationMeasureUnit(java.lang.String measure_type) throws OException
```

Retrieve the unit of the nomination measure with the given measure type. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type.

**Returns:** The string unit of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureUnitByTypeName

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; String unit = parcel.getNominationMeasureUnit(measureType); OConsole.print(String.format("Unit = %s%n", unit)); } } }

### `getNominationMeasureUnit`

```java
public java.lang.String getNominationMeasureUnit(int measure_type_id) throws OException
```

Retrieve the unit of the nomination measure with the given measure type id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The id of the measure type.

**Returns:** The string unit of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureUnitByTypeId

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); String unit = parcel.getNominationMeasureUnit(measureTypeId); OConsole.print(String.format("Unit = %s%n", unit)); } } }

### `getNominationMeasureUnitInt`

```java
public int getNominationMeasureUnitInt(java.lang.String measure_type) throws OException
```

Retrieve the unit of the nomination measure with the given measure type. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type.

**Returns:** The int unit of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureUnitByTypeNameInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int unitId = parcel.getNominationMeasureUnitInt(measureType); OConsole.print(String.format("Unit = %s%n", RefBase.getShortName(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, unitId))); } } }

### `getNominationMeasureUnitInt`

```java
public int getNominationMeasureUnitInt(int measure_type_id) throws OException
```

Retrieve the unit of the nomination measure with the given measure type id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The id of the measure type.

**Returns:** The int unit of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureUnitByTypeIdInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); int unitId = parcel.getNominationMeasureUnitInt(measureTypeId); OConsole.print(String.format("Unit = %s%n", RefBase.getShortName(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, unitId))); } } }

### `getNominationMeasureValue`

```java
public double getNominationMeasureValue(java.lang.String measure_type) throws OException
```

Retrieve the value of the nomination measure with the given measure type. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type.

**Returns:** The value of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureValueByTypeName

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; double value = parcel.getNominationMeasureValue(measureType); OConsole.print(String.format("Value = %f%n", value)); } } }

### `getNominationMeasureValue`

```java
public double getNominationMeasureValue(int measure_type_id) throws OException
```

Retrieve the value of the nomination measure with the given measure type id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The id of the measure type.

**Returns:** The value of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureValueByTypeId

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); double value = parcel.getNominationMeasureValue(measureTypeId); OConsole.print(String.format("Value = %f%n", value)); } } }

### `getNominationMeasureIndex`

```java
public int getNominationMeasureIndex(java.lang.String measure_type) throws OException
```

Retrieve the index of the nomination measure with the given measure type. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type - The measure type.

**Returns:** The index of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureIndexByTypeName

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureIndex = parcel.getNominationMeasureIndex(measureType); OConsole.print(String.format("Index = %d%n", measureIndex)); } } }

### `getNominationMeasureIndex`

```java
public int getNominationMeasureIndex(int measure_type_id) throws OException
```

Retrieve the index of the nomination measure with the given measure type id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- measure_type_id - The id of the measure type.

**Returns:** The index of the given measure type. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetNominationMeasureIndexByTypeId

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); int measureIndex = parcel.getNominationMeasureIndex(measureTypeId); OConsole.print(String.format("Index = %d%n", measureIndex)); } } }

### `addFee`

```java
public int addFee() throws OException
```

Adds a fee. MINIMUM_SYSTEM_VERSION: V23

**Returns:** The index of the fee. OException on failure.

**Throws**
- OException - OException if an error occurs.

**AvsFunction:** SCRIPT_PARCELF_AddFee

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); OConsole.oprint(String.format("New fee index = %d%n", feeIndex)); } } }

### `setFeeCurrency`

```java
public int setFeeCurrency(java.lang.String currency, int fee_index) throws OException
```

Given the fee index, changes the currency on the fee. Note, this will move the fee to a new side which could affect the index of the existing fees on the side. Call the getFees method to get the new fee index. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- currency - The currency to set the fee to.
- fee_index - The index of the fee.

**Returns:** The new side of the fee. OException on failure. Note, this will move the fee to a new side which could affect the index of the existing fees on the side. Call the getFees method to get the new fee index.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_SetFeeCurrency

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int newSide = parcel.setFeeCurrency("EUR", feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); String feeCurrency = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_CURRENCY, feeIndex, newSide); OConsole.oprint(String.format("fee %d now on side %d with index %d. Currency %s%n", feeId, newSide, feeIndex, feeCurrency)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }

### `setFeeCurrency`

```java
public int setFeeCurrency(java.lang.String currency, int fee_index, int side) throws OException
```

Given the fee index and side, changes the currency on the fee. Note, this will move the fee to a new side which could affect the index of the existing fees on the side. Call the getFees method to get the new fee index. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- currency - The currency to set the fee to.
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** The new side of the fee. OException on failure. Note, this will move the fee to a new side which could affect the index of the existing fees on the side. Call the getFees method to get the new fee index.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_SetFeeCurrency

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int currentSide = 2; int newSide = parcel.setFeeCurrency("EUR", feeIndex, currentSide); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); String feeCurrency = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_CURRENCY, feeIndex, newSide); OConsole.oprint(String.format("fee %d now on side %d with index %d. Currency %s%n", feeId, newSide, feeIndex, feeCurrency)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }

### `setFeeCurrency`

```java
public int setFeeCurrency(int currency_id, int fee_index) throws OException
```

Given the fee index, changes the currency on the fee. Note, this will move the fee to a new side which could affect the index of the existing fees on the side. Call the getFees method to get the new fee index. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- currency_id - The currency id to set the fee to.
- fee_index - The index of the fee.

**Returns:** The new side of the fee. OException on failure. Note, this will move the fee to a new side which could affect the index of the existing fees on the side. Call the getFees method to get the new fee index.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_SetFeeCurrencyId

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int currencyId = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "EUR"); int newSide = parcel.setFeeCurrency(currencyId, feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); String feeCurrency = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_CURRENCY, feeIndex, newSide); OConsole.oprint(String.format("fee %d now on side %d with index %d. Currency %s%n", feeId, newSide, feeIndex, feeCurrency)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }

### `setFeeCurrency`

```java
public int setFeeCurrency(int currency_id, int fee_index, int side) throws OException
```

Given the fee index and side, changes the currency on the fee. Note, this will move the fee to a new side which could affect the index of the existing fees on the side. Call the getFees method to get the new fee index. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- currency_id - The currency id to set the fee to.
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** The new side of the fee. OException on failure. Note, this will move the fee to a new side which could affect the index of the existing fees on the side. Call the getFees method to get the new fee index.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_SetFeeCurrencyId

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int currencyId = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "EUR"); int currentSide = 2; int newSide = parcel.setFeeCurrency(currencyId, feeIndex, currentSide); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); String feeCurrency = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_CURRENCY, feeIndex, newSide); OConsole.oprint(String.format("fee %d now on side %d with index %d. Currency %s%n", feeId, newSide, feeIndex, feeCurrency)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }

### `deleteFee`

```java
public OLF_RETURN_CODE deleteFee(int fee_index) throws OException
```

Given the fee index, deletes the fee. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- fee_index - The index of the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_DeleteFee

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); OConsole.oprint(String.format("New fee index = %d%n", feeIndex)); parcel.deleteFee(feeIndex); } } }

### `deleteFee`

```java
public OLF_RETURN_CODE deleteFee(int fee_index, int side) throws OException
```

Given the fee index and side, deletes the fee. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_DeleteFee

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int newSide = parcel.setFeeCurrency("EUR", feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); parcel.deleteFee(feeIndex, newSide); OConsole.oprint(String.format("deleted fee %d on side %d with index %d%n", feeId, newSide, feeIndex)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }

### `setFeeField`

```java
public OLF_RETURN_CODE setFeeField( FEE_PARM_FIELD field, java.lang.String value, int fee_index) throws OException
```

Given the field and index, sets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the fee.
- value - The value to set it to.
- fee_index - The index of the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_SetFeeField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Labor", feeIndex); String value = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex); OConsole.oprint(String.format("string Value = %s%n", value)); } } }

### `setFeeField`

```java
public OLF_RETURN_CODE setFeeField( FEE_PARM_FIELD field, java.lang.String value, int fee_index, int side) throws OException
```

Given the field, index and side, sets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the fee.
- value - The value to set it to.
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_SetFeeField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int newSide = parcel.setFeeCurrency("EUR", feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Labor", feeIndex, newSide); String value = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex, newSide); OConsole.oprint(String.format("string Value = %s%n", value)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }

### `setFeeInfoField`

```java
public OLF_RETURN_CODE setFeeInfoField(java.lang.String info_field_name, java.lang.String value, int fee_index) throws OException
```

Given the info field name and side, sets the fee's info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- info_field_name - The info field name on the fee.
- value - The value to set it to.
- fee_index - The index of the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_SetFeeInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeInfoField("Bulk_Fee_Info", "My Info", feeIndex); String value = parcel.getFeeInfoField("Bulk_Fee_Info", feeIndex); OConsole.oprint(String.format("info Value = %s%n", value)); } } }

### `setFeeInfoField`

```java
public OLF_RETURN_CODE setFeeInfoField(java.lang.String info_field_name, java.lang.String value, int fee_index, int side) throws OException
```

Given the info field name, index and side, sets the fee's info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- info_field_name - The info field name on the fee.
- value - The value to set it to.
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_SetFeeInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int newSide = parcel.setFeeCurrency("EUR", feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); parcel.setFeeInfoField("Bulk_Fee_Info", "My Info", feeIndex, newSide); String value = parcel.getFeeInfoField("Bulk_Fee_Info", feeIndex, newSide); OConsole.oprint(String.format("info Value = %s%n", value)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }

### `getFeeInfoField`

```java
public java.lang.String getFeeInfoField(java.lang.String info_field_name, int fee_index) throws OException
```

Given the info field name and index, gets the fee's info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- info_field_name - The info field name on the fee.
- fee_index - The index of the fee.

**Returns:** The value of the given info fee field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetFeeInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeInfoField("Bulk_Fee_Info", "My Info", feeIndex); String value = parcel.getFeeInfoField("Bulk_Fee_Info", feeIndex); OConsole.oprint(String.format("info Value = %s%n", value)); } } }

### `getFeeInfoField`

```java
public java.lang.String getFeeInfoField(java.lang.String info_field_name, int fee_index, int side) throws OException
```

Given the info field name, index and side, gets the fee's info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- info_field_name - The info field name on the fee.
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** The value of the given info fee field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_PARCELF_GetFeeInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int feeSide = 2; parcel.setFeeInfoField("Bulk_Fee_Info", "My Info", feeIndex, feeSide); String value = parcel.getFeeInfoField("Bulk_Fee_Info", feeIndex, feeSide); OConsole.oprint(String.format("info Value = %s%n", value)); } } }

### `getFeeField`

```java
public java.lang.String getFeeField( FEE_PARM_FIELD field, int fee_index) throws OException
```

Given the field and index, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the fee.
- fee_index - The index of the fee.

**Returns:** The string value of the given fee field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetFeeField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex); String value = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex); OConsole.oprint(String.format("string Value = %s%n", value)); } } }

### `getFeeField`

```java
public java.lang.String getFeeField( FEE_PARM_FIELD field, int fee_index, int side) throws OException
```

Given the field, index and side, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the fee.
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** The string value of the given fee field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetFeeField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int feeSide = 2; parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex, feeSide); String value = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex, feeSide); OConsole.oprint(String.format("string Value = %s%n", value)); } } }

### `getFeeFieldInt`

```java
public int getFeeFieldInt( FEE_PARM_FIELD field, int fee_index) throws OException
```

Given the field and index, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the fee.
- fee_index - The index of the fee.

**Returns:** The int value of the given fee field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetFeeFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int intValue = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_PARCEL_ID, feeIndex); OConsole.oprint(String.format("int Value - parcel id = %d%n", intValue)); } } }

### `getFeeFieldInt`

```java
public int getFeeFieldInt( FEE_PARM_FIELD field, int fee_index, int side) throws OException
```

Given the field, index and side, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the fee.
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** The int value of the given fee field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetFeeFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int feeSide = 2; int intValue = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_PARCEL_ID, feeIndex, feeSide); OConsole.oprint(String.format("int Value - parcel id = %d%n", intValue)); } } }

### `getFeeFieldDouble`

```java
public double getFeeFieldDouble( FEE_PARM_FIELD field, int fee_index) throws OException
```

Given the field and index, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the fee.
- fee_index - The index of the fee.

**Returns:** The double value of the given fee field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetFeeFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE, "123.456", feeIndex); double doubleValue = parcel.getFeeFieldDouble(FEE_PARM_FIELD.FEE_PARM_FEE, feeIndex); OConsole.oprint(String.format("Double Value = %f%n", doubleValue)); } } }

### `getFeeFieldDouble`

```java
public double getFeeFieldDouble( FEE_PARM_FIELD field, int fee_index, int side) throws OException
```

Given the field, index and side, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- field - The field on the fee.
- fee_index - The index of the fee.
- side - The side of the fee.

**Returns:** The double value of the given fee field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_PARCELF_GetFeeFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int feeSide = 2; parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE, "123.456", feeIndex, feeSide); double doubleValue = parcel.getFeeFieldDouble(FEE_PARM_FIELD.FEE_PARM_FEE, feeIndex, feeSide); OConsole.oprint(String.format("Double Value = %f%n", doubleValue)); } } }

### `copyPricingToProvisionalFee`

```java
public OLF_RETURN_CODE copyPricingToProvisionalFee() throws OException
```

This copies a Parcel's financial commodity fee's price structure to its Provisional fee. If the Provisional fee has its Template Fee Source set to Template, this API will change it to Manual. This API is only relevant to Parcel Pricing deals. MINIMUM_SYSTEM_VERSION: V24

**Returns:** OLF_RETURN_SUCCEED on success, OException otherwise

**Throws**
- OException - OException if the system fails to copy pricing to the provisional fee

**AvsFunction:** SCRIPT_PARCEL_CopyPricingToProvisionalFee

**Example:** package com.custom.test; import com.olf.openjvs.*; public class CopyPricing implements IScript { @Override public void execute(IContainerContext context) throws OException { try (Transaction tran = Transaction.retrieve(450924); Parcel parcel = Parcel.getParcel(tran, 1305159)) { parcel.copyPricingToProvisionalFee(); tran.saveIncremental(); } catch (OException e) { OConsole.message(e.getMessage()); } } }

### `getTransForParcelIds`

```java
public static Table getTransForParcelIds( Table tableOfParcelIds) throws OException
```

This method, given a 1 column (COL_TYPE_ENUM.COL_INT) Table of parcel ids, will return a 1 column (COL_TYPE_ENUM.COL_TRAN) Table of transactions that correspond to those parcel ids. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tableOfParcelIds - The table of parcel ids for which to retrieve transactions

**Returns:** A 1 column (COL_TYPE_ENUM.COL_TRAN) Table of transactions corresponding to the given list of parcel ids

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_ParcelUtil_GetTransForParcelIds

**Example:** package com.customer.parcel; import com.olf.openjvs.DBase; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Table tableOfParcelIds = Table.tableNew(); DBase.runSqlFillTable("select parcel_id from parcel_data where ins_num=20685", tableOfParcelIds); Table tableOfTrans = Parcel.getTransForParcelIds(tableOfParcelIds); for (int numRows = tableOfTrans.getNumRows(), row = 1; row <= numRows; row++) { Transaction tran = tableOfTrans.getTran(1, row); Table tp = Parcel.getParcelsFromTran(tran, -1, -1); for (int _numRows = tp.getNumRows(), _row = 1; _row <= _numRows; _row++) { Parcel p = Parcel.getParcelFromTable(tp, 1, _row); p.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0"); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } tableOfParcelIds.destroy(); tableOfTrans.destroy(); } }

### `getParcelsFromTran`

```java
public static Table getParcelsFromTran( Transaction tran) throws OException
```

This method will return parcels associated with the specified tran and side. A specific parcel id can also be specified.

**Parameters**
- tran - The transaction instance.

**Returns:** A valid table of parcels associated with the tran and side. null on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_ParcelUtil_GetParcelsFromTran

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); // ... do something with parcel } } }

### `getParcelsFromTran`

```java
public static Table getParcelsFromTran( Transaction tran, int side) throws OException
```

This method will return parcels associated with the specified tran and side. A specific parcel id can also be specified.

**Parameters**
- tran - The transaction instance.
- side - The side. Defaults to -1 for all sides

**Returns:** A valid table of parcels associated with the tran and side. null on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_ParcelUtil_GetParcelsFromTran

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); // ... do something with parcel } } }

### `getParcelsFromTran`

```java
public static Table getParcelsFromTran( Transaction tran, int side, int parcel_id) throws OException
```

This method will return parcels associated with the specified tran and side. A specific parcel id can also be specified. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tran - The transaction instance.
- side - The side. Defaults to -1 for all sides
- parcel_id - A specific parcel id to retrieve. Defaults to -1 for all parcels.

**Returns:** A valid table of parcels associated with the tran and side. null on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_ParcelUtil_GetParcelsFromTran

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); // ... do something with parcel } } }

### `getParcelFromTable`

```java
public static Parcel getParcelFromTable( Table t, int col, int row) throws OException
```

This method will return the parcel stored in table at the column and row specified. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- t -
- col - The column number where the parcel is located
- row - The row number where the parcel is located

**Returns:** A valid parcel on success. null on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_TABLE_GetParcel

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); // ... do something with parcel } } }

### `getParcelFromTable`

```java
public static Parcel getParcelFromTable( Table t, java.lang.String colname, int row) throws OException
```

This method will return the parcel stored in table at the column and row specified. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- t -
- colname - The name of the column where the parcel is located
- row - The row number where the parcel is located

**Returns:** A valid parcel on success. null on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_TABLE_GetParcelN

**Example:** package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); // ... do something with parcel } } }

### `Free`

```java
public static void Free( Parcel proxy)
```

No description documented.

### `splitIntoOperationalParcel`

```java
public static int splitIntoOperationalParcel( Transaction tran, int side, int profile_seq_num, int parcel_id) throws OException
```

Split the parcel into an operational parcel. The unscheduled volume on the parcel will be moved to the new parcel and the unscheduled volume on the original parcel will be set to zero. The parcel ID of the new parcel will be returned. The caller should pass in a valid physical side. If the operation is unsuccessful, the method will throw an OException. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - Transaction pointer.
- side - Physical Side
- profile_seq_num - profile seq num
- parcel_id - id of the parcel to be split.

**Returns:** On successful completion, method will return the ID of the new parcel.

**Throws**
- OException - If the specified parcel is not eligible for operational split or the operation is unsuccessful, the method will throw OException.

**AvsFunction:** SCRIPT_PARCEL_SplitIntoOperationalParcel

**Example:** package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profile_seq_num = 0, dest_parcel_id, parcel_group_id = 10110; int src_parcel_id = 10111, newParcelID; try { dest_parcel_id = Parcel.getParcelIdOfFirstUnscheduledOperationalParcelInGroup(tran, side, profile_seq_num, parcel_group_id) if (dest_parcel_id > 1) { if(1 == Parcel.moveUnscheduledVolume(tran, side, profile_seq_num, src_parcel_id, dest_parcel_id)) OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" is moved to parcel:"+dest_parcel_id); else OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" could not be moved to parcel:"+dest_parcel_id); } else { newParcelID = Parcel.splitIntoOperationalParcel(tran, side, profile_seq_num, src_parcel_id); if (newParcelID !=0 ) { OConsole.print("Parcel is split. The new operational parcel ID:" + newParcelID); } else { OConsole.print("Error while splitting the parcel."); } } } catch (OException ex) { OConsole.print("Error while splitting the parcel:"+src_parcel_id); } } }

### `splitIntoOperationalParcel`

```java
public static int splitIntoOperationalParcel( Transaction tran, int side, int profile_seq_num, int parcel_id, double volume) throws OException
```

Split the parcel into an operational parcel. The specified unscheduled volume on the parcel will be moved to the new parcel and the unscheduled volume on the original parcel will be reduced by the same amount. The parcel ID of the new parcel will be returned. The caller should pass in a valid physical side. If the operation is unsuccessful, method will throw an OException. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - Transaction Object
- side - Physical Side
- profile_seq_num - profile seq num
- parcel_id - id of the specified parcel
- volume - Volume to be moved.

**Returns:** On successful completion, method will return the ID of the new parcel.

**Throws**
- OException - If the specified parcel is not eligible for operational split or the operation is unsuccessful, the method will throw OException.

**AvsFunction:** SCRIPT_PARCEL_SplitIntoOperationalParcelOnVolume

**Example:** package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profile_seq_num = 0, dest_parcel_id, parcel_group_id = 10110; int src_parcel_id = 10111, newParcelID; double newVolume = 1000.00; try { dest_parcel_id = Parcel.getParcelIdOfFirstUnscheduledOperationalParcelInGroup(tran, side, profile_seq_num, parcel_group_id) if (dest_parcel_id > 1) { if(1 == Parcel.moveUnscheduledVolume(tran, side, profile_seq_num, src_parcel_id, dest_parcel_id)) OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" is moved to parcel:"+dest_parcel_id); else OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" could not be moved to parcel:"+dest_parcel_id); } else { newParcelID = Parcel.splitIntoOperationalParcel(tran, side, profile_seq_num, src_parcel_id, newVolume); if (newParcelID !=0 ) { OConsole.print("Parcel is split. The new operational parcel ID:" + newParcelID); } else { OConsole.print("Error while splitting the parcel."); } } } catch (OException ex) { OConsole.print("Error while splitting the parcel:"+src_parcel_id); } } }

### `moveUnscheduledVolume`

```java
public static int moveUnscheduledVolume( Transaction tran, int side, int profile_seq_num, int src_parcel_id, int dest_parcel_id) throws OException
```

Move the unscheduled quantity from source parcel to the destination parcel. The volume on source parcel will be set to zero. The caller should pass in a valid physical side. If the operation is unsuccessful, method will throw OException. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - Transaction pointer.
- side - Physical Side
- profile_seq_num - profile
- src_parcel_id - id of the source parcel
- dest_parcel_id - id of the destination parcel

**Returns:** OLF_RETURN_

**Throws**
- OException - OException.

**AvsFunction:** SCRIPT_PARCEL_MoveUnscheduledVolume

**Example:** package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profile_seq_num = 0, dest_parcel_id, parcel_group_id = 10110; int src_parcel_id = 10111, newParcelID; try { dest_parcel_id = Parcel.getParcelIdOfFirstUnscheduledOperationalParcelInGroup(tran, side, profile_seq_num, parcel_group_id) if (dest_parcel_id > 1) { if(1 == Parcel.moveUnscheduledVolume(tran, side, profile_seq_num, src_parcel_id, dest_parcel_id)) OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" is moved to parcel:"+dest_parcel_id); else OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" could not be moved to parcel:"+dest_parcel_id); } else { newParcelID = Parcel.splitIntoOperationalParcel(tran, side, profile_seq_num, src_parcel_id); if (newParcelID !=0 ) { OConsole.print("Parcel is split. The new operational parcel ID:" + newParcelID); } else { OConsole.print("Error while splitting the parcel."); } } } catch (OException ex) { OConsole.print("Error while splitting the parcel:"+src_parcel_id); } } }

### `clearUnscheduledVolume`

```java
public static int clearUnscheduledVolume( Transaction tran, int side, int profile_seq_num, int parcel_id) throws OException
```

The unscheduled quantity on the parcel will be set to zero. The caller should pass in a valid physical side. If the operation is unsuccessful, the method will throw OException. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - Transaction pointer
- side - Physical Side
- profile_seq_num - profile
- parcel_id - id of the specified parcel

**Returns:** OLF_RETURN_

**Throws**
- OException - OException.

**AvsFunction:** SCRIPT_PARCEL_ClearUnscheduledVolume

**Example:** package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profile_seq_num = 0; int parcel_id = 10111, newParcelID; try { if (1 == Parcel.clearUnscheduledVolume(tran, side, profile_seq_num, parcel_id)) { OConsole.print("The unscheduled volume on the parcel is set to zero parcel ID:" + parcel_id); } else { OConsole.print("Error while clearing the unscheduled volume on the parcel parcel ID:" + parcel_id); } } catch (OException ex) { OConsole.print("Error while clearing the unscheduled volume on the parcel parcel ID:" + parcel_id); } } }

### `getParcelIdOfFirstUnscheduledOperationalParcelInGroup`

```java
public static int getParcelIdOfFirstUnscheduledOperationalParcelInGroup( Transaction tran, int side, int profile_seq_num, int parcel_group_id) throws OException
```

Return the first unscheduled parcel id from the parcel group. The caller should pass in a valid physical side.If an unscheduled parcel from the group is not found then -1 will be returned. On unexpected error application will throw OException. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - Transaction pointer
- side - Physical Side
- profile_seq_num - profile seq num
- parcel_group_id - parcel group id.

**Returns:** On successful search, method will return the first unscheduled parcel id, Else -1 will be returned.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCEL_GetParcelIdOfFirstUnscheduledOperationalParcelInGroup

**Example:** package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profile_seq_num = 0, dest_parcel_id, parcel_group_id = 10110; int src_parcel_id = 10111, newParcelID; try { dest_parcel_id = Parcel.getParcelIdOfFirstUnscheduledOperationalParcelInGroup(tran, side, profile_seq_num, parcel_group_id) if (dest_parcel_id > 1) { if(1 == Parcel.moveUnscheduledVolume(tran, side, profile_seq_num, src_parcel_id, dest_parcel_id)) OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" is moved to parcel:"+dest_parcel_id); else OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" could not be moved to parcel:"+dest_parcel_id); } else { newParcelID = Parcel.splitIntoOperationalParcel(tran, side, profile_seq_num, src_parcel_id); if (newParcelID !=0 ) { OConsole.print("Parcel is split. The new operational parcel ID:" + newParcelID); } else { OConsole.print("Error while splitting the parcel."); } } } catch (OException ex) { OConsole.print("Error while splitting the parcel:"+src_parcel_id); } } }

### `reduceUnscheduledVolumeFromParcelGroup`

```java
public static int reduceUnscheduledVolumeFromParcelGroup( Transaction tran, int side, int profile_seq_num, int parcel_group_id, double vol_delta) throws OException
```

This method will try to reduce the volume specified by ?vol_delta? from the unscheduled TSDs in the parcel group. If the total volume on all unscheduled TSDs in the parcel group is less than the volume passed in, all unscheduled TSD volume will be set to zero. If the total volume on all unscheduled TSDs in the parcel group is greater than the volume passed in, the volume from the unscheduled TSDs in the group will be reduced until total reduced volume equals delta volume passed in. The caller should pass in a valid physical side. On unsuccessful termination the method will throw OException. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran - Transaction Object
- side - Physical Side
- profile_seq_num - Profile Seq Num
- parcel_group_id - Parcel Group ID
- vol_delta - Volume to be reduced from the parcel group.

**Returns:** OLF_RETURN_

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_PARCEL_ReduceUnscheduledVolumeFromParcelGroup

**Example:** package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profileSeqNum = 0; int parcelGroupId = 10111, newParcelID; double deltaVol = 100.0; try { if (1 == Parcel.reduceUnscheduledVolumeFromParcelGroup(tran, side, profileSeqNum parcelGroupId, deltaVol )) { OConsole.print("Delta volume is successfully reduced from the parcel group."); } else { OConsole.print("Error while Reducing the unscheduled volume"); } } catch (OException ex) { OConsole.print("Error while Reducing the unscheduled volume"); } } }

### `getRecommendedOptionsListing`

```java
public static Table getRecommendedOptionsListing( Transaction tran) throws OException
```

Given the transaction, this method will return a table of recommended leg options for each parcel ranked by PNL in order to help the user decide which option to choose for each parcel. This API is only relevant to physical deals with optionality. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- tran - The transaction to retrieve option listing from. Only deal that has parcel pricing with optionality is supported

**Returns:** The options listing table on success. OException on failure.

**Throws**
- OException - OException if the function fails to retrieve the options listing

**AvsFunction:** SCRIPT_GetRecommendedOptionsListingByTran

**Example:** package com.customer.scriptsamples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ScriptSamplesScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table options = null; Table parcels = null; try { tran = Transaction.retrieve(450850); options = Parcel.getRecommendedOptionsListing(tran); // group by pnl per parcel in descending order so we find the // highest pnl per parcel at top of each row options.clearGroupBy(); options.addGroupBy("parcel_id"); options.addGroupBy("pnl", TABLE_SORT_DIR_ENUM.TABLE_SORT_DIR_DESCENDING); options.groupBy(); int row = options.findInt("parcel_id", 1304899, SEARCH_ENUM.FIRST_IN_GROUP); parcels = Parcel.getParcelsFromTran(tran, 1, 1304902); Parcel parcel = Parcel.getParcelFromTable(parcels, "parcel_ptr", 1); // on default the highest pnl is on the first row in the group int highestPnlSide = options.getInt("side", row); // move the parcel to the highest pnl's side parcel.setField(PARCELF_FIELD.PARCELF_PARCEL_OPTIONALITY, 0, "", highestPnlSide); tran.saveIncremental(); } finally { if (options != null) { options.dispose(); } if (parcels != null) { parcels.dispose(); } if (tran != null) { tran.dispose(); } } } }

### `getRecommendedOptionsListing`

```java
public static Table getRecommendedOptionsListing( Transaction tran, int side) throws OException
```

Given the transaction and side, this method will return a table of recommended leg options for each parcel ranked by PNL in order to help the user decide which option to choose for each parcel. This API is only relevant to physical deals with optionality. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- tran - The transaction to retrieve option listing from. Only deal that has parcel pricing with optionality is supported
- side - the side of the deal. The method will also include side of the primary leg and all option legs

**Returns:** The options listing table on success. OException on failure.

**Throws**
- OException - OException if the function fails to retrieve the options listing

**AvsFunction:** SCRIPT_GetRecommendedOptionsListingByCommitment

**Example:** package com.customer.scriptsamples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ScriptSamplesScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table options = null; Table parcels = null; try { tran = Transaction.retrieve(450850); options = Parcel.getRecommendedOptionsListing(tran, 1); // group by pnl per parcel in descending order so we find the // highest pnl per parcel at top of each row options.clearGroupBy(); options.addGroupBy("parcel_id"); options.addGroupBy("pnl", TABLE_SORT_DIR_ENUM.TABLE_SORT_DIR_DESCENDING); options.groupBy(); int row = options.findInt("parcel_id", 1304899, SEARCH_ENUM.FIRST_IN_GROUP); parcels = Parcel.getParcelsFromTran(tran, 1, 1304902); Parcel parcel = Parcel.getParcelFromTable(parcels, "parcel_ptr", 1); // on default the highest pnl is on the first row in the group int highestPnlSide = options.getInt("side", row); // move the parcel to the highest pnl's side parcel.setField(PARCELF_FIELD.PARCELF_PARCEL_OPTIONALITY, 0, "", highestPnlSide); tran.saveIncremental(); } finally { if (options != null) { options.dispose(); } if (parcels != null) { parcels.dispose(); } if (tran != null) { tran.dispose(); } } } }

### `getRecommendedOptionsListing`

```java
public static Table getRecommendedOptionsListing( Transaction tran, int side, int parcel_id) throws OException
```

Given the transaction, side and parcel, this method will return a table of recommended leg options for each parcel ranked by PNL in order to help the user decide which option to choose for each parcel. This API is only relevant to physical deals with optionality. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- tran - The transaction to retrieve option listing from. Only deal that has parcel pricing with optionality is supported
- side - the side of the deal. The method will also include side of the primary leg and all option legs
- parcel_id - parcel id of the parcel to retrieve optionality for

**Returns:** The options listing table on success. OException on failure.

**Throws**
- OException - OException if the function fails to retrieve the options listing

**AvsFunction:** SCRIPT_GetRecommendedOptionsListingByParcel

**Example:** package com.customer.scriptsamples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ScriptSamplesScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table options = null; Table parcels = null; try { tran = Transaction.retrieve(450850); options = Parcel.getRecommendedOptionsListing(tran, 1, 1304902); parcels = Parcel.getParcelsFromTran(tran, 1, 1304902); Parcel parcel = Parcel.getParcelFromTable(parcels, "parcel_ptr", 1); // group by pnl per parcel in descending order so we find the // highest pnl per parcel at top of each row options.clearGroupBy(); options.addGroupBy("parcel_id"); options.addGroupBy("pnl", TABLE_SORT_DIR_ENUM.TABLE_SORT_DIR_DESCENDING); options.groupBy(); // move the parcel to the highest pnl's side parcel.setField(PARCELF_FIELD.PARCELF_PARCEL_OPTIONALITY, 0, "", highestPnlSide); tran.saveIncremental(); } finally { if (options != null) { options.dispose(); } if (parcels != null) { parcels.dispose(); } if (tran != null) { tran.dispose(); } } } }

### `getParcel`

```java
public static Parcel getParcel( Transaction tran, int parcel_id) throws OException
```

Given the transaction and parcel id, retrieve the parcel. If side is known then it will only look into the given side to find the parcel. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- tran - The transaction the parcel is located.
- parcel_id - The parcel id for the specific parcel.

**Returns:** Returns the parcel on success. OException on failure. The parcel should be disposed by the caller.

**Throws**
- OException - OException on any internal failures or invalid parameters.

**AvsFunction:** SCRIPT_PARCEL_GetParcel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.PARCELF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355)){ OConsole.println(p.getField(PARCELF_FIELD.PARCELF_DELIVERY_ID, 1)); } } }

### `getParcel`

```java
public static Parcel getParcel( Transaction tran, int parcel_id, int side) throws OException
```

Given the transaction and parcel id, retrieve the parcel. If side is known then it will only look into the given side to find the parcel. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- tran - The transaction the parcel is located.
- parcel_id - The parcel id for the specific parcel.
- side - The specific side the parcel is located. If not given it will attempt to locate the parcel by looking through every side.

**Returns:** Returns the parcel on success. OException on failure. The parcel should be disposed by the caller.

**Throws**
- OException - OException on any internal failures or invalid parameters.

**AvsFunction:** SCRIPT_PARCEL_GetParcel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.PARCELF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355, 1)){ OConsole.println(p.getField(PARCELF_FIELD.PARCELF_DELIVERY_ID, 1)); } } }

### `getParcelByDeliveryID`

```java
public static Parcel getParcelByDeliveryID( Transaction tran, int delivery_id) throws OException
```

Given the delivery ID returns the parcel on the transaction. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- tran - The Transaction object on which is parcel is located.
- delivery_id - The delivery ID for the nomination.

**Returns:** Returns the parcel on success. OException on failure. The parcel should be disposed by the caller.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the parcel.

**AvsFunction:** SCRIPT_PARCEL_GetParcelByDeliveryID

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 476914; int deliveryId = 291866; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcelByDeliveryID(tran, deliveryId);) { int numTickets = parcel.getDeliveryTicketCount(); int ticketIndex = parcel.getInvoiceDeliveryTicketIndex(); String strTicketDate = parcel.getDeliveryTicketField(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_DELIVERY_DATE, ticketIndex); int unitId = parcel.getDeliveryTicketFieldInt(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, ticketIndex); double dVolume = parcel.getDeliveryTicketFieldDouble(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, ticketIndex); String infoValue = parcel.getDeliveryTicketInfoField("Inspector", ticketIndex); OConsole.oprint(String.format("Found %d tickets on Parcel, Invoice Ticket is at Index %d, Date %s, Volume %.2f, Unit = %d, Inspected by '%s'%n", numTickets, ticketIndex, strTicketDate, dVolume, unitId, infoValue)); } } }

### `getConstraintUsageDetails`

```java
public static Table getConstraintUsageDetails( Transaction tran) throws OException
```

This method is meant for use on Parcel Pricing deals, to get the usage status of Tolerance Constraints set up on the deal. MINIMUM_SYSTEM_VERSION: V25

**Returns:** Returns a table of Constraint Usage data along with information about the parcels contributing to the usage. The table should be disposed by the caller.

**Throws**
- OException - OException on failure

**AvsFunction:** SCRIPT_ParcelUtil_GetConstraintUsageDetailsFromTran

**Example:** package com.custom.test; import com.olf.openjvs.*; public class CopyPricing implements IScript { @Override public void execute(IContainerContext context) throws OException { try (Transaction tran = Transaction.retrieve(450924); Table usageDetails = Parcel.getConstraintUsageDetails(tran)) { usageDetails.viewTable(); } catch (OException e) { OConsole.message(e.getMessage()); } } }

### `getConstraintUsageDetails`

```java
public static Table getConstraintUsageDetails( Transaction tran, int side) throws OException
```

This method is meant for use on Parcel Pricing deals, to get the usage status of Tolerance Constraints set up on the deal for a particular side. MINIMUM_SYSTEM_VERSION: V25

**Returns:** Returns a table of Constraint Usage data along with information about the parcels contributing to the usage. The table should be disposed by the caller.

**Throws**
- OException - OException on failure

**AvsFunction:** SCRIPT_ParcelUtil_GetConstraintUsageDetailsFromTran

**Example:** package com.custom.test; import com.olf.openjvs.*; public class CopyPricing implements IScript { @Override public void execute(IContainerContext context) throws OException { try (Transaction tran = Transaction.retrieve(450924); Table usageDetails = Parcel.getConstraintUsageDetails(tran, 1)) { usageDetails.viewTable(); } catch (OException e) { OConsole.message(e.getMessage()); } } }

## Source examples

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0"); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0", -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0", -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0", -1, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0", -1, -1, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY, -1, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_GROUP; import com.olf.openjvs.enums.TRANF_GROUP_ACTION; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); parcel.groupAdd(PARCELF_GROUP.PARCELF_GROUP_PARCEL, 0, TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_COPY, -1, -1, -1, -1); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "")); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Parcel Internal Strategy = " + p.getField(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1, -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "")); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Int value of parcel id = " + p.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1, -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "")); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", -1, -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel p = Parcel.getParcelFromTable(tableOfParcels, 1, row); OConsole.oprint("Double value of parcel volume = " + p.getFieldDouble(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", -1, -1, -1, -1)); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, ); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); Transaction parcelTran = parcel.getTran(); // ... do something with parcelTran } } }
```

```java
package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }
```

```java
package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003, -1, -1, -1, -1 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }
```

```java
package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003, -1, -1 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }
```

```java
package parcel.test; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; import com.olf.openjvs.OConsole; import com.olf.openjvs.Util; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num = 104496; Transaction tran = Util.NULL_TRAN; try { tran = Transaction.retrieve(tran_num); } catch (OException exception) { OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); int parcel_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_PARCEL_ID, 0, "", -1, -1); int internal_strategy = parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1); int location_id = parcel.getFieldInt(PARCELF_FIELD.PARCELF_LOCATION, 0, "", -1, -1); OConsole.oprint("Parcel ID: " + parcel_id + " Internal Strategy = " + internal_strategy + " location_id: " + location_id + "\n"); try { OConsole.oprint(" new strategy: " + parcel.getFieldInt(PARCELF_FIELD.PARCELF_INT_STRATEGY, 0, "", -1, -1)); parcel.setField(PARCELF_FIELD.PARCELF_INTENT_LOCATION, 1, "", 40003, -1, -1, -1 ); } catch (OException exception) { OConsole.oprint("Failed to set parcel field\n"); tran.destroy(); Util.exitFail(); } } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.destroy(); } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.TRANF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355, 1); Table parcelFees = p.getParcelFees()){ if(parcelFees.getNumRows() > 0){ int feeSeqNum = parcelFees.getInt("fee_seq_num", 1); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_DESC1, 1, "", "Test description", feeSeqNum); } } } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.TRANF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355, 1); Table parcelFees = p.getParcelFees(1)){ if(parcelFees.getNumRows() > 0){ int feeSeqNum = parcelFees.getInt("fee_seq_num", 1); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_DESC1, 1, "", "Test description", feeSeqNum); } } } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.TRANF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355, 1); Table parcelFees = p.getParcelFees(1, 1000)){ if(parcelFees.getNumRows() > 0){ int feeSeqNum = parcelFees.getInt("fee_seq_num", 1); tran.setField(TRANF_FIELD.TRANF_FEE_PARM_DESC1, 1, "", "Test description", feeSeqNum); } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { try (Table dailyPnl = parcel.getDailyPnlTable(); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); try (Table dailyPnl = parcel.getDailyPnlTable(startDate); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); int currency = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate, currency); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); int currency = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); Boolean applyDiscountFactor = true; try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate, currency, applyDiscountFactor); ) { int numRows = dailyPnl.getNumRows(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); Double pnl = dailyPnl.getDouble(2, row); OConsole.oprint(String.format("Date (%s) PnL (%f)%n", formattedDate.trim(), pnl)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); int currency = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); Boolean applyDiscountFactor = true; Boolean includeOptionalLegs = true; try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate, currency, applyDiscountFactor, includeOptionalLegs); ) { int numRows = dailyPnl.getNumRows(); int numCols = dailyPnl.getNumCols(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); String dateString = String.format("Date (%s)", formattedDate.trim()); StringBuilder pnlString = new StringBuilder(); for (int col = 2; col<=numCols;col++) { Double pnl = dailyPnl.getDouble(col, row); pnlString.append(String.format("%s(%f) ", dailyPnl.getColTitle(col), pnl)); } OConsole.oprint(String.format("%s %s%n", dateString, pnlString)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451045; int parcelId = 1306734; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); Table additionalCosts = getAdditionalCosts()) { int startDate = ODateTime.strDateTimeToDate("06/01/2011"); int endDate = ODateTime.strDateTimeToDate("12/31/2011"); int currency = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); Boolean applyDiscountFactor = true; Boolean includeOptionalLegs = true; try (Table dailyPnl = parcel.getDailyPnlTable(startDate, endDate, currency, applyDiscountFactor, includeOptionalLegs, additionalCosts); ) { int numRows = dailyPnl.getNumRows(); int numCols = dailyPnl.getNumCols(); for (int row = 1; row<=numRows;row++) { String formattedDate = dailyPnl.formatCell(1, row); String dateString = String.format("Date (%s)", formattedDate.trim()); StringBuilder pnlString = new StringBuilder(); for (int col = 2; col<=numCols;col++) { Double pnl = dailyPnl.getDouble(col, row); pnlString.append(String.format("%s(%f) ", dailyPnl.getColTitle(col), pnl)); } OConsole.oprint(String.format("%s %s%n", dateString, pnlString)); } } } } private Table getAdditionalCosts() throws OException { Table additionalCosts = new Table("Additional Costs"); additionalCosts.addCol("side", COL_TYPE_ENUM.COL_INT); additionalCosts.addCol("cost", COL_TYPE_ENUM.COL_DOUBLE); addAdditionalCost(additionalCosts, 1, 100.001); addAdditionalCost(additionalCosts, 3, -100.001); addAdditionalCost(additionalCosts, 5, 1000.0001); addAdditionalCost(additionalCosts, 7, -1000.0001); return additionalCosts; } private void addAdditionalCost(Table additionalCosts, int side, double cost) throws OException { int row = additionalCosts.addRow(); additionalCosts.setInt(1, row, side); additionalCosts.setDouble(2, row, cost); } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, 1); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, 1); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, 1); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, 1); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int count = parcel.getDeliveryEventCount(); OConsole.print(String.format("%nParcel ID %d has %d Delivery Events", parcelId, count)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate("B/L"); int date = parcel.getDeliveryEventDateInt("B/L"); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate("B/L", 0); int date = parcel.getDeliveryEventDateInt("B/L", 0); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate(1); int date = parcel.getDeliveryEventDateInt(1); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String dateString = parcel.getDeliveryEventDate(1, 0); int date = parcel.getDeliveryEventDateInt(1, 0); OConsole.print(String.format("%nParcel ID: %d, B/L Date: %d (%s)", parcelId, date, dateString)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int eventIndex = parcel.getDeliveryEventIndex("B/L"); String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, eventIndex); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, eventIndex); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, eventIndex); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, eventIndex); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int eventIndex = parcel.getDeliveryEventIndex("B/L", 0); String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, eventIndex); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, eventIndex); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, eventIndex); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, eventIndex); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int eventIndex = parcel.getDeliveryEventIndex(1); String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, eventIndex); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, eventIndex); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, eventIndex); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, eventIndex); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int eventIndex = parcel.getDeliveryEventIndex(1, 0); String type = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, eventIndex); String source = parcel.getDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SOURCE_TYPE, eventIndex); double id = parcel.getDeliveryEventFieldDouble(DELIVERY_EVENT_FIELD.DE_SOURCE_ID, eventIndex); int date = parcel.getDeliveryEventFieldInt(DELIVERY_EVENT_FIELD.DE_DATE, eventIndex); OConsole.print(String.format("%nParcel ID: %d, %s Delivery Event: %s, Source Id: %d, Date: %d (%s)", parcelId, source, type, (int) id, date, OCalendar.formatDateInt(date))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventDate("COD", "12/1/2011"); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventDate(20001, "12/1/2011"); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventDate("COD", 40877); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventDate(20001, 40877); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventType("B/L", "COD"); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.setDeliveryEventType(1, 20001); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addDeliveryEvent(); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_TYPE, "COD", index); parcel.setDeliveryEventDate("COD", "12/1/2011"); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdateDeliveryEvent("COD", "12/1/2011"); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SYMDATE, "1m", index); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdateDeliveryEvent(20001, "12/1/2011"); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SYMDATE, "1m", index); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdateDeliveryEvent("COD", 40877); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SYMDATE, "1m", index); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdateDeliveryEvent(20001, 40877); parcel.setDeliveryEventField(DELIVERY_EVENT_FIELD.DE_SYMDATE, "1m", index); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deleteDeliveryEvent(1); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deleteDeliveryEventByType("COD"); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deleteDeliveryEventByType(20001); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); String type = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel id: %d, Planned Measure: %s", parcelId, type)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); int measureTypeInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); measureIndex = parcel.getPlannedMeasureIndex(measureTypeInt); String measureTypeStr = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s", parcelId, measureTypeStr)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int count = parcel.getPlannedMeasureCount(); OConsole.print(String.format("%nParcel ID %d has %d Planned Measures", parcelId, count)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); String type = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s", parcelId, type)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); String type = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure as an integer: %d.", parcelId, type, typeAsInt)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureIndex = parcel.getPlannedMeasureIndex("TestMeasure"); String type = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); double measureLowerValue = parcel.getPlannedMeasureFieldDouble(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_LOWER_VALUE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure lower value: %f.", parcelId, type, measureLowerValue)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit: %s.", parcelId, measure, unit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); String unit = parcel.getPlannedMeasureUnit(typeAsInt); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit: %s.", parcelId, measure, unit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); int unitAsInt = parcel.getPlannedMeasureUnitInt(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit: (%s,%d).", parcelId, measure, unit, unitAsInt)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); int unitAsInt = parcel.getPlannedMeasureUnitInt(typeAsInt); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit: (%s,%d).", parcelId, measure, unit, unitAsInt)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); double measureValue = parcel.getPlannedMeasureValue(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure Value:%f unit:%s.", parcelId, measure, measureValue, unit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String unit = parcel.getPlannedMeasureUnit(measure); int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); double measureValue = parcel.getPlannedMeasureValue(typeAsInt); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure Value:%f unit:%s.", parcelId, measure, measureValue, unit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; int measureIndex = parcel.getPlannedMeasureIndex(measure); String newMeasureValue = "2.2"; parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_LOWER_VALUE, newMeasureValue, measureIndex); double measureValue = parcel.getPlannedMeasureFieldDouble(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_LOWER_VALUE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, mlanned measure value to set:%s planned measure value after update:%f.", parcelId, measure, newMeasureValue, measureValue)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; String newMeasureUnit = "NewUnit"; String oldMeasureUnit = parcel.getPlannedMeasureUnit(measure); parcel.setPlannedMeasureUnit(measure, newMeasureUnit); String measureUnit = parcel.getPlannedMeasureUnit(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit before:%s and after:%s.", parcelId, measure, oldMeasureUnit, measureUnit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); int newUnitID = Ref.getValue(SHM_USR_TABLES_ENUM.UNIT_DISPLAY_TABLE, "NewUnit"); String oldMeasureUnitStr = parcel.getPlannedMeasureUnit(measure); parcel.setPlannedMeasureUnit(typeAsInt, newUnitID); String measureUnit = parcel.getPlannedMeasureUnit(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure unit before:%s and after:%s.", parcelId, measure, oldMeasureUnitStr, measureUnit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; double newMeasureValue = 2.2; double oldMeasureValue = parcel.getPlannedMeasureValue(measure); parcel.setPlannedMeasureValue(measure, newMeasureValue); double measureValue = parcel.getPlannedMeasureValue(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure value before:%f and after:%f.", parcelId, measure, oldMeasureValue, measureValue)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasure"; int measureIndex = parcel.getPlannedMeasureIndex(measure); int typeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); double newMeasureValue = 2.2; double oldMeasureValue = parcel.getPlannedMeasureValue(measure); parcel.setPlannedMeasureValue(typeAsInt, newMeasureValue); double measureValue = parcel.getPlannedMeasureValue(measure); OConsole.print(String.format("%nParcel ID: %d, Planned Measure: %s, Planned Measure value before:%f and after:%f.", parcelId, measure, oldMeasureValue, measureValue)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String measure = "TestMeasureA"; String newMeasure = "TestMeasureB"; parcel.setPlannedMeasureType(measure, newMeasure); int measureIndex = parcel.getPlannedMeasureIndex(newMeasure); String newMeasureType = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure type before:%s and after:%s.", parcelId, measure, newMeasureType)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311449; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { String oldMeasure = "TestMeasureA"; int newMeasureTypeAsInt = Ref.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, "TestMeasureB"); int measureIndex = parcel.getPlannedMeasureIndex(oldMeasure); int currentMeasuretypeAsInt = parcel.getPlannedMeasureFieldInt(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); parcel.setPlannedMeasureType(currentMeasuretypeAsInt, newMeasureTypeAsInt); String newMeasureType = parcel.getPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("%nParcel ID: %d, Planned Measure type before:%s and after:%s.", parcelId, oldMeasure, newMeasureType)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addPlannedMeasure(); parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_MEASUREMENT_TYPE, "TestMeasureType", index); parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_UNIT, "TestUnit", index); parcel.setPlannedMeasureValue("TestMeasureType", 0.5); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int index = parcel.addOrUpdatePlannedMeasure("TestMeasureType", "TestUnit", 0.5); parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_COMMENT, "This is a test", index); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureTypeId = Ref.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, "TestMeasure"); int measureUnitId = Ref.getValue(SHM_USR_TABLES_ENUM.UNIT_DISPLAY_TABLE, "TestUnit"); int index = parcel.addOrUpdatePlannedMeasure(measureTypeId, measureUnitId, 0.5); parcel.setPlannedMeasureField(PLANNED_MEASURE_FIELD.PLANNED_MEASURE_COMMENT, "This is a test", index); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deletePlannedMeasure(1); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { parcel.deletePlannedMeasureByType("TestMeasureType"); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452580; int parcelId = 1311488; try ( Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId); ) { int measureTypeId = Ref.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, "TestMeasure"); parcel.deletePlannedMeasureByType(measureTypeId); tran.saveIncremental(); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.OBSERVED_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; int measureIndex = 8; String value = parcel.getObservedMeasureField(OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_VALUE, ticketIndex, measureIndex); OConsole.oprint(String.format("Value = %s%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Ash4444"; int measureIndex = parcel.getObservedMeasureIndex(ticketIndex, measureType); OConsole.oprint(String.format("Index = %d%n", measureIndex)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Ash4444"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); int measureIndex = parcel.getObservedMeasureIndex(ticketIndex, measureTypeId); OConsole.oprint(String.format("Index = %d%n", measureIndex)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; int measureCount = parcel.getObservedMeasureCount(ticketIndex); OConsole.oprint(String.format("Measure Count = %d%n", measureCount)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Flash Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); int unitId = parcel.getObservedMeasureUnitInt(ticketIndex, measureTypeId); OConsole.oprint(String.format("Unit = %s%n", RefBase.getShortName(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, unitId))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Flash Point"; int unitId = parcel.getObservedMeasureUnitInt(ticketIndex, measureType); OConsole.oprint(String.format("Unit = %s%n", RefBase.getShortName(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, unitId))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Ash4444"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); double value = parcel.getObservedMeasureValue(ticketIndex, measureTypeId); OConsole.oprint(String.format("Value = %f%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Ash4444"; double value = parcel.getObservedMeasureValue(ticketIndex, measureType); OConsole.oprint(String.format("Value = %f%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.OBSERVED_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; int measureIndex = 8; int value = parcel.getObservedMeasureFieldInt(OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_UNIT, ticketIndex, measureIndex); OConsole.oprint(String.format("Value = %d%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.OBSERVED_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; int measureIndex = 8; double value = parcel.getObservedMeasureFieldDouble(OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_VALUE, ticketIndex, measureIndex); OConsole.oprint(String.format("Value = %f%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Flash Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); String unit = parcel.getObservedMeasureUnit(ticketIndex, measureTypeId); OConsole.oprint(String.format("Unit = %s%n", unit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 451451; int parcelId = 1307480; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int ticketIndex = 1; String measureType = "Flash Point"; String unit = parcel.getObservedMeasureUnit(ticketIndex, measureType); OConsole.oprint(String.format("Unit = %s%n", unit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 476914; int deliveryId = 291866; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcelByDeliveryID(tran, deliveryId);) { int numTickets = parcel.getDeliveryTicketCount(); int ticketIndex = parcel.getInvoiceDeliveryTicketIndex(); String strTicketDate = parcel.getDeliveryTicketField(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_DELIVERY_DATE, ticketIndex); int unitId = parcel.getDeliveryTicketFieldInt(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, ticketIndex); double dVolume = parcel.getDeliveryTicketFieldDouble(DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, ticketIndex); String infoValue = parcel.getDeliveryTicketInfoField("Inspector", ticketIndex); OConsole.oprint(String.format("Found %d tickets on Parcel, Invoice Ticket is at Index %d, Date %s, Volume %.2f, Unit = %d, Inspected by '%s'%n", numTickets, ticketIndex, strTicketDate, dVolume, unitId, infoValue)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.NOMINATION_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int measureIndex = 6; String value = parcel.getNominationMeasureField(NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, measureIndex); OConsole.print(String.format("Value = %s%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.NOMINATION_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int measureIndex = 6; int value = parcel.getNominationMeasureFieldInt(NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_UNIT, measureIndex); OConsole.print(String.format("Value = %d%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.NOMINATION_MEASURE_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int measureIndex = 6; double value = parcel.getNominationMeasureFieldDouble(NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, measureIndex); OConsole.print(String.format("Value = %f%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int measureCount = parcel.getNominationMeasureCount(); OConsole.print(String.format("Measure Count = %d%n", measureCount)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; String unit = parcel.getNominationMeasureUnit(measureType); OConsole.print(String.format("Unit = %s%n", unit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); String unit = parcel.getNominationMeasureUnit(measureTypeId); OConsole.print(String.format("Unit = %s%n", unit)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int unitId = parcel.getNominationMeasureUnitInt(measureType); OConsole.print(String.format("Unit = %s%n", RefBase.getShortName(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, unitId))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); int unitId = parcel.getNominationMeasureUnitInt(measureTypeId); OConsole.print(String.format("Unit = %s%n", RefBase.getShortName(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, unitId))); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; double value = parcel.getNominationMeasureValue(measureType); OConsole.print(String.format("Value = %f%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); double value = parcel.getNominationMeasureValue(measureTypeId); OConsole.print(String.format("Value = %f%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureIndex = parcel.getNominationMeasureIndex(measureType); OConsole.print(String.format("Index = %d%n", measureIndex)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452768; int parcelId = 1311991; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { String measureType = "Cloud Point"; int measureTypeId = RefBase.getValue(SHM_USR_TABLES_ENUM.MEASUREMENT_TYPE_TABLE, measureType); int measureIndex = parcel.getNominationMeasureIndex(measureTypeId); OConsole.print(String.format("Index = %d%n", measureIndex)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); OConsole.oprint(String.format("New fee index = %d%n", feeIndex)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int newSide = parcel.setFeeCurrency("EUR", feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); String feeCurrency = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_CURRENCY, feeIndex, newSide); OConsole.oprint(String.format("fee %d now on side %d with index %d. Currency %s%n", feeId, newSide, feeIndex, feeCurrency)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int currentSide = 2; int newSide = parcel.setFeeCurrency("EUR", feeIndex, currentSide); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); String feeCurrency = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_CURRENCY, feeIndex, newSide); OConsole.oprint(String.format("fee %d now on side %d with index %d. Currency %s%n", feeId, newSide, feeIndex, feeCurrency)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int currencyId = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "EUR"); int newSide = parcel.setFeeCurrency(currencyId, feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); String feeCurrency = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_CURRENCY, feeIndex, newSide); OConsole.oprint(String.format("fee %d now on side %d with index %d. Currency %s%n", feeId, newSide, feeIndex, feeCurrency)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.fnd.RefBase; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int currencyId = RefBase.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "EUR"); int currentSide = 2; int newSide = parcel.setFeeCurrency(currencyId, feeIndex, currentSide); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); String feeCurrency = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_CURRENCY, feeIndex, newSide); OConsole.oprint(String.format("fee %d now on side %d with index %d. Currency %s%n", feeId, newSide, feeIndex, feeCurrency)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); OConsole.oprint(String.format("New fee index = %d%n", feeIndex)); parcel.deleteFee(feeIndex); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int newSide = parcel.setFeeCurrency("EUR", feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); parcel.deleteFee(feeIndex, newSide); OConsole.oprint(String.format("deleted fee %d on side %d with index %d%n", feeId, newSide, feeIndex)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Labor", feeIndex); String value = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex); OConsole.oprint(String.format("string Value = %s%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int newSide = parcel.setFeeCurrency("EUR", feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Labor", feeIndex, newSide); String value = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex, newSide); OConsole.oprint(String.format("string Value = %s%n", value)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeInfoField("Bulk_Fee_Info", "My Info", feeIndex); String value = parcel.getFeeInfoField("Bulk_Fee_Info", feeIndex); OConsole.oprint(String.format("info Value = %s%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); // get the fee id so we can find it later int feeId = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_FEE_ID, feeIndex); // change the fee currency which will move it to a new side int newSide = parcel.setFeeCurrency("EUR", feeIndex); // get all the fees on the side the fee moved to try (Table sideFees = parcel.getParcelFees(newSide)) { int feeRow = sideFees.unsortedFindInt("fee_id", feeId); if (feeRow>0) { feeIndex = sideFees.getInt("fee_seq_num", feeRow); parcel.setFeeInfoField("Bulk_Fee_Info", "My Info", feeIndex, newSide); String value = parcel.getFeeInfoField("Bulk_Fee_Info", feeIndex, newSide); OConsole.oprint(String.format("info Value = %s%n", value)); } else { OConsole.oprint(String.format("failed to find fee %d on side %d%n", feeId, newSide)); } } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int feeSide = 2; parcel.setFeeInfoField("Bulk_Fee_Info", "My Info", feeIndex, feeSide); String value = parcel.getFeeInfoField("Bulk_Fee_Info", feeIndex, feeSide); OConsole.oprint(String.format("info Value = %s%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex); String value = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex); OConsole.oprint(String.format("string Value = %s%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int feeSide = 2; parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex, feeSide); String value = parcel.getFeeField(FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex, feeSide); OConsole.oprint(String.format("string Value = %s%n", value)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int intValue = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_PARCEL_ID, feeIndex); OConsole.oprint(String.format("int Value - parcel id = %d%n", intValue)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int feeSide = 2; int intValue = parcel.getFeeFieldInt(FEE_PARM_FIELD.FEE_PARM_PARCEL_ID, feeIndex, feeSide); OConsole.oprint(String.format("int Value - parcel id = %d%n", intValue)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE, "123.456", feeIndex); double doubleValue = parcel.getFeeFieldDouble(FEE_PARM_FIELD.FEE_PARM_FEE, feeIndex); OConsole.oprint(String.format("Double Value = %f%n", doubleValue)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.FEE_PARM_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int tranNum = 452211; int parcelId = 1313006; try (Transaction tran = Transaction.retrieve(tranNum); Parcel parcel = Parcel.getParcel(tran, parcelId);) { int feeIndex = parcel.addFee(); int feeSide = 2; parcel.setFeeField(FEE_PARM_FIELD.FEE_PARM_FEE, "123.456", feeIndex, feeSide); double doubleValue = parcel.getFeeFieldDouble(FEE_PARM_FIELD.FEE_PARM_FEE, feeIndex, feeSide); OConsole.oprint(String.format("Double Value = %f%n", doubleValue)); } } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class CopyPricing implements IScript { @Override public void execute(IContainerContext context) throws OException { try (Transaction tran = Transaction.retrieve(450924); Parcel parcel = Parcel.getParcel(tran, 1305159)) { parcel.copyPricingToProvisionalFee(); tran.saveIncremental(); } catch (OException e) { OConsole.message(e.getMessage()); } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.DBase; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; import com.olf.openjvs.enums.PARCELF_FIELD; import com.olf.openjvs.enums.TRAN_STATUS_ENUM; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Table tableOfParcelIds = Table.tableNew(); DBase.runSqlFillTable("select parcel_id from parcel_data where ins_num=20685", tableOfParcelIds); Table tableOfTrans = Parcel.getTransForParcelIds(tableOfParcelIds); for (int numRows = tableOfTrans.getNumRows(), row = 1; row <= numRows; row++) { Transaction tran = tableOfTrans.getTran(1, row); Table tp = Parcel.getParcelsFromTran(tran, -1, -1); for (int _numRows = tp.getNumRows(), _row = 1; _row <= _numRows; _row++) { Parcel p = Parcel.getParcelFromTable(tp, 1, _row); p.setField(PARCELF_FIELD.PARCELF_INT_VOLUME, 0, "", "3100.0"); } tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); } tableOfParcelIds.destroy(); tableOfTrans.destroy(); } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, "parcel_ptr", row); // ... do something with parcel } } }
```

```java
package com.customer.parcel; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Parcel; import com.olf.openjvs.Table; import com.olf.openjvs.Transaction; public class ParcelScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(20639); Table tableOfParcels = Parcel.getParcelsFromTran(tran, -1, -1); for (int numRows = tableOfParcels.getNumRows(), row = 1; row <= numRows; row++) { Parcel parcel = Parcel.getParcelFromTable(tableOfParcels, 1, row); // ... do something with parcel } } }
```

```java
package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profile_seq_num = 0, dest_parcel_id, parcel_group_id = 10110; int src_parcel_id = 10111, newParcelID; try { dest_parcel_id = Parcel.getParcelIdOfFirstUnscheduledOperationalParcelInGroup(tran, side, profile_seq_num, parcel_group_id) if (dest_parcel_id > 1) { if(1 == Parcel.moveUnscheduledVolume(tran, side, profile_seq_num, src_parcel_id, dest_parcel_id)) OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" is moved to parcel:"+dest_parcel_id); else OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" could not be moved to parcel:"+dest_parcel_id); } else { newParcelID = Parcel.splitIntoOperationalParcel(tran, side, profile_seq_num, src_parcel_id); if (newParcelID !=0 ) { OConsole.print("Parcel is split. The new operational parcel ID:" + newParcelID); } else { OConsole.print("Error while splitting the parcel."); } } } catch (OException ex) { OConsole.print("Error while splitting the parcel:"+src_parcel_id); } } }
```

```java
package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profile_seq_num = 0, dest_parcel_id, parcel_group_id = 10110; int src_parcel_id = 10111, newParcelID; double newVolume = 1000.00; try { dest_parcel_id = Parcel.getParcelIdOfFirstUnscheduledOperationalParcelInGroup(tran, side, profile_seq_num, parcel_group_id) if (dest_parcel_id > 1) { if(1 == Parcel.moveUnscheduledVolume(tran, side, profile_seq_num, src_parcel_id, dest_parcel_id)) OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" is moved to parcel:"+dest_parcel_id); else OConsole.print("The unscheduled volume on parcel:"+src_parcel_id+" could not be moved to parcel:"+dest_parcel_id); } else { newParcelID = Parcel.splitIntoOperationalParcel(tran, side, profile_seq_num, src_parcel_id, newVolume); if (newParcelID !=0 ) { OConsole.print("Parcel is split. The new operational parcel ID:" + newParcelID); } else { OConsole.print("Error while splitting the parcel."); } } } catch (OException ex) { OConsole.print("Error while splitting the parcel:"+src_parcel_id); } } }
```

```java
package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profile_seq_num = 0; int parcel_id = 10111, newParcelID; try { if (1 == Parcel.clearUnscheduledVolume(tran, side, profile_seq_num, parcel_id)) { OConsole.print("The unscheduled volume on the parcel is set to zero parcel ID:" + parcel_id); } else { OConsole.print("Error while clearing the unscheduled volume on the parcel parcel ID:" + parcel_id); } } catch (OException ex) { OConsole.print("Error while clearing the unscheduled volume on the parcel parcel ID:" + parcel_id); } } }
```

```java
package testParcelOps; import com.olf.openjvs.*; public class SplitParcel implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Transaction tran = OpService.retrieveOriginalTran(1); int side = 1, profileSeqNum = 0; int parcelGroupId = 10111, newParcelID; double deltaVol = 100.0; try { if (1 == Parcel.reduceUnscheduledVolumeFromParcelGroup(tran, side, profileSeqNum parcelGroupId, deltaVol )) { OConsole.print("Delta volume is successfully reduced from the parcel group."); } else { OConsole.print("Error while Reducing the unscheduled volume"); } } catch (OException ex) { OConsole.print("Error while Reducing the unscheduled volume"); } } }
```

```java
package com.customer.scriptsamples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ScriptSamplesScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table options = null; Table parcels = null; try { tran = Transaction.retrieve(450850); options = Parcel.getRecommendedOptionsListing(tran); // group by pnl per parcel in descending order so we find the // highest pnl per parcel at top of each row options.clearGroupBy(); options.addGroupBy("parcel_id"); options.addGroupBy("pnl", TABLE_SORT_DIR_ENUM.TABLE_SORT_DIR_DESCENDING); options.groupBy(); int row = options.findInt("parcel_id", 1304899, SEARCH_ENUM.FIRST_IN_GROUP); parcels = Parcel.getParcelsFromTran(tran, 1, 1304902); Parcel parcel = Parcel.getParcelFromTable(parcels, "parcel_ptr", 1); // on default the highest pnl is on the first row in the group int highestPnlSide = options.getInt("side", row); // move the parcel to the highest pnl's side parcel.setField(PARCELF_FIELD.PARCELF_PARCEL_OPTIONALITY, 0, "", highestPnlSide); tran.saveIncremental(); } finally { if (options != null) { options.dispose(); } if (parcels != null) { parcels.dispose(); } if (tran != null) { tran.dispose(); } } } }
```

```java
package com.customer.scriptsamples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ScriptSamplesScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table options = null; Table parcels = null; try { tran = Transaction.retrieve(450850); options = Parcel.getRecommendedOptionsListing(tran, 1); // group by pnl per parcel in descending order so we find the // highest pnl per parcel at top of each row options.clearGroupBy(); options.addGroupBy("parcel_id"); options.addGroupBy("pnl", TABLE_SORT_DIR_ENUM.TABLE_SORT_DIR_DESCENDING); options.groupBy(); int row = options.findInt("parcel_id", 1304899, SEARCH_ENUM.FIRST_IN_GROUP); parcels = Parcel.getParcelsFromTran(tran, 1, 1304902); Parcel parcel = Parcel.getParcelFromTable(parcels, "parcel_ptr", 1); // on default the highest pnl is on the first row in the group int highestPnlSide = options.getInt("side", row); // move the parcel to the highest pnl's side parcel.setField(PARCELF_FIELD.PARCELF_PARCEL_OPTIONALITY, 0, "", highestPnlSide); tran.saveIncremental(); } finally { if (options != null) { options.dispose(); } if (parcels != null) { parcels.dispose(); } if (tran != null) { tran.dispose(); } } } }
```

```java
package com.customer.scriptsamples; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ScriptSamplesScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; Table options = null; Table parcels = null; try { tran = Transaction.retrieve(450850); options = Parcel.getRecommendedOptionsListing(tran, 1, 1304902); parcels = Parcel.getParcelsFromTran(tran, 1, 1304902); Parcel parcel = Parcel.getParcelFromTable(parcels, "parcel_ptr", 1); // group by pnl per parcel in descending order so we find the // highest pnl per parcel at top of each row options.clearGroupBy(); options.addGroupBy("parcel_id"); options.addGroupBy("pnl", TABLE_SORT_DIR_ENUM.TABLE_SORT_DIR_DESCENDING); options.groupBy(); // move the parcel to the highest pnl's side parcel.setField(PARCELF_FIELD.PARCELF_PARCEL_OPTIONALITY, 0, "", highestPnlSide); tran.saveIncremental(); } finally { if (options != null) { options.dispose(); } if (parcels != null) { parcels.dispose(); } if (tran != null) { tran.dispose(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.PARCELF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355)){ OConsole.println(p.getField(PARCELF_FIELD.PARCELF_DELIVERY_ID, 1)); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.PARCELF_FIELD; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { try(Transaction tran = Transaction.retrieve(451124); Parcel p = Parcel.getParcel(tran, 1307355, 1)){ OConsole.println(p.getField(PARCELF_FIELD.PARCELF_DELIVERY_ID, 1)); } } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class CopyPricing implements IScript { @Override public void execute(IContainerContext context) throws OException { try (Transaction tran = Transaction.retrieve(450924); Table usageDetails = Parcel.getConstraintUsageDetails(tran)) { usageDetails.viewTable(); } catch (OException e) { OConsole.message(e.getMessage()); } } }
```

```java
package com.custom.test; import com.olf.openjvs.*; public class CopyPricing implements IScript { @Override public void execute(IContainerContext context) throws OException { try (Transaction tran = Transaction.retrieve(450924); Table usageDetails = Parcel.getConstraintUsageDetails(tran, 1)) { usageDetails.viewTable(); } catch (OException e) { OConsole.message(e.getMessage()); } } }
```

## Provenance

Embedded pages: `Parcel.html`, `Parcel_1.html`
