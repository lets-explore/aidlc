# Cargo

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Cargo extends OIntPtr`

This class is used for interfacing with cargo. IMPORTANT NOTE: At this time the cargo table that is passed into the scripting engine is a copy, so adding new rows will not add rows to the cargo listing on the screen. The cargo table that is passed in contains pointers to objects owned by the core code, so changes to these objects are permanent. This works the same way as the Table.getNom() for working on nominations from a script.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static Cargo wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `setField`

```java
public int setField( CARGOF_FIELD field, int side, java.lang.String name, java.lang.String edit_string) throws OException
```

This method will set the field specified on a cargo to the value specified by 'edit_string'

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- edit_string - The user input string

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_SetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name"); c.save(); } }

### `setField`

```java
public int setField( CARGOF_FIELD field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2) throws OException
```

This method will set the field specified on a cargo to the value specified by 'edit_string'

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- edit_string - The user input string
- seq_num_2 - The second sequence number. Reserved for future use.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_SetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name", -1); c.save(); } }

### `setField`

```java
public int setField( CARGOF_FIELD field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3) throws OException
```

This method will set the field specified on a cargo to the value specified by 'edit_string'

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- edit_string - The user input string
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_SetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name", -1, -1); c.save(); } }

### `setField`

```java
public int setField( CARGOF_FIELD field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method will set the field specified on a cargo to the value specified by 'edit_string'

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- edit_string - The user input string
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.
- seq_num_4 - The fourth sequence number. Reserved for future use.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_SetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name", -1, -1, -1); c.save(); } }

### `setField`

```java
public int setField( CARGOF_FIELD field, int side, java.lang.String name, java.lang.String edit_string, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method will set the field specified on a cargo to the value specified by 'edit_string' MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- edit_string - The user input string
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.
- seq_num_4 - The fourth sequence number. Reserved for future use.
- seq_num_5 - The fifth sequence number. Reserved for future use.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on error.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_SetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name", -1, -1, -1, -1); c.save(); } }

### `getField`

```java
public java.lang.String getField( CARGOF_FIELD field, int side) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The cargo field
- side - The side

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0)); } }

### `getField`

```java
public java.lang.String getField( CARGOF_FIELD field, int side, java.lang.String name) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0)); } }

### `getField`

```java
public java.lang.String getField( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0, "")); } }

### `getField`

```java
public java.lang.String getField( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1)); } }

### `getField`

```java
public java.lang.String getField( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method retrieves the string value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.
- seq_num_4 - The fourth sequence number. Reserved for future use.

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1, -1)); } }

### `getField`

```java
public java.lang.String getField( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method retrieves the string value of the field specified. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.
- seq_num_4 - The fourth sequence number. Reserved for future use.
- seq_num_5 - The fifth sequence number. Reserved for future use.

**Returns:** String value of field as would be displayed on screen.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetField

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1, -1, -1)); } }

### `getFieldInt`

```java
public int getFieldInt( CARGOF_FIELD field, int side) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The cargo field
- side - The side

**Returns:** Integer value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldInt

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0)); } }

### `getFieldInt`

```java
public int getFieldInt( CARGOF_FIELD field, int side, java.lang.String name) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name

**Returns:** Integer value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldInt

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "")); } }

### `getFieldInt`

```java
public int getFieldInt( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.

**Returns:** Integer value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldInt

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "", -1)); } }

### `getFieldInt`

```java
public int getFieldInt( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.

**Returns:** Integer value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldInt

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "", -1, -1)); } }

### `getFieldInt`

```java
public int getFieldInt( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method retrieves the integer value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.
- seq_num_4 - The fourth sequence number. Reserved for future use.

**Returns:** Integer value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldInt

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "", -1, -1, -1)); } }

### `getFieldInt`

```java
public int getFieldInt( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method retrieves the integer value of the field specified. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.
- seq_num_4 - The fourth sequence number. Reserved for future use.
- seq_num_5 - The fifth sequence number. Reserved for future use.

**Returns:** Integer value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldInt

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "", -1, -1, -1, -1)); } }

### `getFieldDouble`

```java
public double getFieldDouble( CARGOF_FIELD field, int side) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The cargo field
- side - The side

**Returns:** The double value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldDouble

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0)); } }

### `getFieldDouble`

```java
public double getFieldDouble( CARGOF_FIELD field, int side, java.lang.String name) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name

**Returns:** The double value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldDouble

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "")); } }

### `getFieldDouble`

```java
public double getFieldDouble( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.

**Returns:** The double value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldDouble

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1)); } }

### `getFieldDouble`

```java
public double getFieldDouble( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.

**Returns:** The double value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldDouble

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1)); } }

### `getFieldDouble`

```java
public double getFieldDouble( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

This method retrieves the double value of the field specified.

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.
- seq_num_4 - The fourth sequence number. Reserved for future use.

**Returns:** The double value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldDouble

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1, -1)); } }

### `getFieldDouble`

```java
public double getFieldDouble( CARGOF_FIELD field, int side, java.lang.String name, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

This method retrieves the double value of the field specified. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- field - The cargo field
- side - The side
- name - The cargo info name
- seq_num_2 - The second sequence number. Reserved for future use.
- seq_num_3 - The third sequence number. Reserved for future use.
- seq_num_4 - The fourth sequence number. Reserved for future use.
- seq_num_5 - The fifth sequence number. Reserved for future use.

**Returns:** The double value of the field specified.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGOF_GetFieldDouble

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1, -1, -1)); } }

### `save`

```java
@Deprecated public int save() throws OException
```

Deprecated.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other OLF_RETURN_CODE on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGO_Save

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name"); c.save(); } }

### `newCargo`

```java
@Deprecated public static Cargo newCargo() throws OException
```

Deprecated.

**Returns:** An allocated cargo on success. null on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGO_New

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name"); c.save(); } }

### `load`

```java
@Deprecated public static Cargo load(int cargo_id) throws OException
```

Deprecated.

**Parameters**
- cargo_id - The cargo id of the cargo to load

**Returns:** A valid cargo on success. null on failure.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGO_Load

**Example:** package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name"); c.save(); } }

### `getCargo`

```java
public static Cargo getCargo( Table t, int col, int row) throws OException
```

Gets Cargo object handle from the passed table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- t - table containing a cargo object pointer
- col - column of cargo object pointer
- row - row of cargo object pointer

**Returns:** Returns Cargo object handle on success, and throws OException on failure

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_CARGO_GetCargo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, cargo_table ; Cargo cargo ; argt = context.getArgumentsTable().; cargo_table = argt.getTable( "cargo_table", 1 ) ; cargo = Cargo.getCargo( cargo_table, 2, 1); // cargo_ptr is at index 2 in cargo table } }

### `getCargo`

```java
public static Cargo getCargo( Table t, java.lang.String colname, int row) throws OException
```

Gets Cargo object handle from passed in table MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- t - Table containing a Cargo object pointer
- colname - Name of column with Cargo pointers
- row - Row with cell containing Cargo pointer

**Returns:** Cargo object handle, throws OException in case of error

**Throws**
- OException - OException when any of table, column, row are invalid, or when the pointer in the table is null.

**AvsFunction:** SCRIPT_CARGO_GetCargoN

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, cargo_table ; Cargo cargo ; argt = context.getArgumentsTable().; cargo_table = argt.getTable( "cargo_table", 1 ) ; cargo = Cargo.getCargo( cargo_table, "cargo_ptr", 1); // cargo_ptr is at index 2 in cargo table } }

### `setCargo`

```java
public static int setCargo( Table table, java.lang.String colname, int row, Cargo cargo) throws OException
```

Set the Cargo object handle into the table at indicated cell MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - table to have the Cargo object set into
- colname - name of column of Cargo object handle type
- row - row number of cell to set
- cargo - Cargo object handle to set into cell

**Returns:** Returns OLF_RETURN_SUCCEED (1) on success and throws OException on failure

**Throws**
- OException - OException - when value cannot be set in the table

**AvsFunction:** SCRIPT_CARGO_SetCargoN

**Example:** import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Cargo c ; Table table, argt ; c = Cargo.load( 20091 ) ; argt = context.getArgumentsTable(); cargo_table = argt.getTable( "cargo_table", 1 ) ; Cargo.setCargo( cargo_table, "cargo_ptr", 3 ) ; } }

### `setCargo`

```java
public static int setCargo( Table table, int col, int row, Cargo cargo) throws OException
```

Set the Cargo object handle into the table at indicated cell. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- table - table to have the Cargo object set into
- col - column number having Cargo pointer type
- row - row number of cell to set
- cargo - Cargo object handle to set into cell

**Returns:** Returns OLF_RETURN_SUCCEED (1) on success and throws OException on failure

**Throws**
- OException - OException - when value cannot be set in the table

**AvsFunction:** SCRIPT_CARGO_SetCargo

**Example:** import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Cargo c ; Table table, argt ; c = Cargo.load( 20091 ) ; argt = context.getArgumentsTable(); cargo_table = argt.getTable( "cargo_table", 1 ) ; Cargo.setCargo( cargo_table, 2, 3 ) ; } }

## Source examples

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name"); c.save(); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name", -1); c.save(); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name", -1, -1); c.save(); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name", -1, -1, -1); c.save(); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Cargo c = Cargo.newCargo(); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name", -1, -1, -1, -1); c.save(); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0, "")); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1, -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getField(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1, -1, -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "")); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "", -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "", -1, -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "", -1, -1, -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Successfully retrieved cargo with cargo id "+ c.getFieldInt(CARGOF_FIELD.CARGOF_CARGO_ID, 0, "", -1, -1, -1, -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "")); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1, -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); OConsole.oprint("Quantity is " + c.getFieldDouble(CARGOF_FIELD.CARGOF_QUANTITY, 0, "", -1, -1, -1, -1)); } }
```

```java
package com.customer.cargo; import com.olf.openjvs.Cargo; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.CARGOF_FIELD; public class CargoScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int cargoId = 20345; Cargo c = Cargo.load(cargoId); c.setField(CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, 0, "", "Short name"); c.save(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, cargo_table ; Cargo cargo ; argt = context.getArgumentsTable().; cargo_table = argt.getTable( "cargo_table", 1 ) ; cargo = Cargo.getCargo( cargo_table, 2, 1); // cargo_ptr is at index 2 in cargo table } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, cargo_table ; Cargo cargo ; argt = context.getArgumentsTable().; cargo_table = argt.getTable( "cargo_table", 1 ) ; cargo = Cargo.getCargo( cargo_table, "cargo_ptr", 1); // cargo_ptr is at index 2 in cargo table } }
```

```java
import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Cargo c ; Table table, argt ; c = Cargo.load( 20091 ) ; argt = context.getArgumentsTable(); cargo_table = argt.getTable( "cargo_table", 1 ) ; Cargo.setCargo( cargo_table, "cargo_ptr", 3 ) ; } }
```

```java
import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Cargo c ; Table table, argt ; c = Cargo.load( 20091 ) ; argt = context.getArgumentsTable(); cargo_table = argt.getTable( "cargo_table", 1 ) ; Cargo.setCargo( cargo_table, 2, 3 ) ; } }
```

## Provenance

Embedded pages: `Cargo.html`, `Cargo_1.html`
