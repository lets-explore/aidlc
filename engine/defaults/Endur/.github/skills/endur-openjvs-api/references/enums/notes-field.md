# NOTES_FIELD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NOTES_FIELD extends java.lang.Enum< NOTES_FIELD >`

No class-level description documented.

## Constants

- `NF_BEGIN_EXT_PARTY`
- `NF_BEGIN_EXT_SETTLE`
- `NF_BEGIN_INT_PARTY`
- `NF_BEGIN_INT_SETTLE`
- `NF_DOC_COVERAGE_END_DATE`
- `NF_DOC_COVERAGE_START_DATE`
- `NF_DOC_EXTERNAL_REF`
- `NF_DOC_ID`
- `NF_DOC_INTERNAL_REF`
- `NF_DOC_STATUS`
- `NF_END_EXT_PARTY`
- `NF_END_EXT_SETTLE`
- `NF_END_INT_PARTY`
- `NF_END_INT_SETTLE`
- `NF_EXT_CONTACT_FAX`
- `NF_EXT_CONTACT_PHONE`
- `NF_EXT_PARTY_ABRV_NAME`
- `NF_EXT_PARTY_ADDR1`
- `NF_EXT_PARTY_ADDR2`
- `NF_EXT_PARTY_CITY`
- `NF_EXT_PARTY_COUNTRY`
- `NF_EXT_PARTY_FAX`
- `NF_EXT_PARTY_FULL_NAME`
- `NF_EXT_PARTY_INT_REF_A`
- `NF_EXT_PARTY_INT_REF_B`
- `NF_EXT_PARTY_INT_REF_C`
- `NF_EXT_PARTY_PHONE`
- `NF_EXT_PARTY_STATE`
- `NF_EXT_PARTY_ZIP`
- `NF_EXT_SETTLE_ABBV_BANK_NAME`
- `NF_EXT_SETTLE_ACCOUNT_DESCRIPTION`
- `NF_EXT_SETTLE_ACCT_ID`
- `NF_EXT_SETTLE_ACCT_NAME`
- `NF_EXT_SETTLE_ACCT_NUM`
- `NF_EXT_SETTLE_ADD_DELIVERY_CODE`
- `NF_EXT_SETTLE_ADDRESS1`
- `NF_EXT_SETTLE_ADDRESS2`
- `NF_EXT_SETTLE_BANK_NAME`
- `NF_EXT_SETTLE_CITY`
- `NF_EXT_SETTLE_COUNTRY`
- `NF_EXT_SETTLE_CURRENCY`
- `NF_EXT_SETTLE_DELIVERY_CODE`
- `NF_EXT_SETTLE_DELIVERY_TYPE`
- `NF_EXT_SETTLE_FAX`
- `NF_EXT_SETTLE_HOLDING_ADD_DELIVERY_CODE`
- `NF_EXT_SETTLE_HOLDING_DELIVERY_CODE`
- `NF_EXT_SETTLE_HOLDING_DELIVERY_TYPE`
- `NF_EXT_SETTLE_PHONE`
- `NF_EXT_SETTLE_STATE`
- `NF_EXT_SETTLE_ZIP`
- `NF_FORM_NAME`
- `NF_INT_PARTY_ABRV_NAME`
- `NF_INT_PARTY_ADDR1`
- `NF_INT_PARTY_ADDR2`
- `NF_INT_PARTY_CITY`
- `NF_INT_PARTY_COUNTRY`
- `NF_INT_PARTY_FAX`
- `NF_INT_PARTY_FULL_NAME`
- `NF_INT_PARTY_INT_REF_A`
- `NF_INT_PARTY_INT_REF_B`
- `NF_INT_PARTY_INT_REF_C`
- `NF_INT_PARTY_PHONE`
- `NF_INT_PARTY_STATE`
- `NF_INT_PARTY_ZIP`
- `NF_INT_SETTLE_ABBV_BANK_NAME`
- `NF_INT_SETTLE_ACCOUNT_DESCRIPTION`
- `NF_INT_SETTLE_ACCT_ID`
- `NF_INT_SETTLE_ACCT_NAME`
- `NF_INT_SETTLE_ACCT_NUM`
- `NF_INT_SETTLE_ADD_DELIVERY_CODE`
- `NF_INT_SETTLE_ADDRESS1`
- `NF_INT_SETTLE_ADDRESS2`
- `NF_INT_SETTLE_BANK_NAME`
- `NF_INT_SETTLE_CITY`
- `NF_INT_SETTLE_COUNTRY`
- `NF_INT_SETTLE_CURRENCY`
- `NF_INT_SETTLE_DELIVERY_CODE`
- `NF_INT_SETTLE_DELIVERY_TYPE`
- `NF_INT_SETTLE_FAX`
- `NF_INT_SETTLE_HOLDING_ADD_DELIVERY_CODE`
- `NF_INT_SETTLE_HOLDING_DELIVERY_CODE`
- `NF_INT_SETTLE_HOLDING_DELIVERY_TYPE`
- `NF_INT_SETTLE_PHONE`
- `NF_INT_SETTLE_STATE`
- `NF_INT_SETTLE_ZIP`
- `NF_PARAM_HOL_SCHED`
- `NF_PARAM_RESET_HOL_SCHED`

## Constructors

None documented.

## Methods

### `values`

```java
public static NOTES_FIELD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NOTES_FIELD c : NOTES_FIELD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NOTES_FIELD valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static NOTES_FIELD fromInt(int id)
```

No description documented.

## Source examples

```java
for (NOTES_FIELD c : NOTES_FIELD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NOTES_FIELD.html`, `NOTES_FIELD_1.html`
