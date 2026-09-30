# AMR_USER_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum AMR_USER_STATUS extends java.lang.Enum< AMR_USER_STATUS >`

No class-level description documented.

## Constants

- `AMR_USER_STATUS_BROUGHT_FORWARD`
- `AMR_USER_STATUS_CANCEL_RECORD`
- `AMR_USER_STATUS_CASH_APPLIED`
- `AMR_USER_STATUS_CASH_TRADE`
- `AMR_USER_STATUS_CASH_UNAPPLY`
- `AMR_USER_STATUS_CREATE_ALLOCATION`
- `AMR_USER_STATUS_DISCARD_RECORD`
- `AMR_USER_STATUS_DOC_STATUS`
- `AMR_USER_STATUS_DUPLICATE_RECORD`
- `AMR_USER_STATUS_FILTERED_RECORD`
- `AMR_USER_STATUS_HAS_DUPLICATES`
- `AMR_USER_STATUS_HAS_NETTING`
- `AMR_USER_STATUS_IGNORE_RECORD`
- `AMR_USER_STATUS_INVALID`
- `AMR_USER_STATUS_INVALID_RECORD`
- `AMR_USER_STATUS_INVESTIGATE`
- `AMR_USER_STATUS_MANUAL_ENTRY`
- `AMR_USER_STATUS_MANUALLY_UPDATED`
- `AMR_USER_STATUS_MESSAGE`
- `AMR_USER_STATUS_NET_TO_ZERO`
- `AMR_USER_STATUS_NETTED_RECORD`
- `AMR_USER_STATUS_NONE`
- `AMR_USER_STATUS_OUT_OF_RANGE_RECORD`
- `AMR_USER_STATUS_PRE_PROCESSING`
- `AMR_USER_STATUS_PROCESSED`
- `AMR_USER_STATUS_RECONCILED`
- `AMR_USER_STATUS_TPM_EXCEPTION`
- `AMR_USER_STATUS_USER_DEFINED_01`
- `AMR_USER_STATUS_USER_DEFINED_02`
- `AMR_USER_STATUS_USER_DEFINED_03`
- `AMR_USER_STATUS_USER_DEFINED_04`
- `AMR_USER_STATUS_USER_DEFINED_05`
- `AMR_USER_STATUS_USER_DEFINED_06`
- `AMR_USER_STATUS_USER_DEFINED_07`
- `AMR_USER_STATUS_USER_DEFINED_08`
- `AMR_USER_STATUS_USER_DEFINED_09`
- `AMR_USER_STATUS_VOID_RECORD`
- `AMR_USER_STATUS_WRITE_OFF`

## Constructors

None documented.

## Methods

### `values`

```java
public static AMR_USER_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (AMR_USER_STATUS c : AMR_USER_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static AMR_USER_STATUS valueOf(java.lang.String name)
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
public final int jvsValue()
```

No description documented.

### `fromInt`

```java
public static AMR_USER_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (AMR_USER_STATUS c : AMR_USER_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `AMR_USER_STATUS.html`
