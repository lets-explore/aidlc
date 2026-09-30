# COMM_DEAL_VALIDATION_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum COMM_DEAL_VALIDATION_ENUM extends java.lang.Enum< COMM_DEAL_VALIDATION_ENUM >`

No class-level description documented.

## Constants

- `COMM_DEAL_AB_FEE_ID_VALIDATION`
- `COMM_DEAL_AB_FEE_PRICING_GROUP_NUM_VALIDATION`
- `COMM_DEAL_AB_TAX_VALIDATION`
- `COMM_DEAL_AB_TRAN_EVENT_VALIDATION`
- `COMM_DEAL_ALL_VALIDATIONS`
- `COMM_DEAL_BASE_INS_TYPE_VALIDATION`
- `COMM_DEAL_CONTAINERIZED_DISPATCH_VALIDATION`
- `COMM_DEAL_CONTAINERIZED_NOM_VALIDATION`
- `COMM_DEAL_DOUBLE_TRIPLE_PLAY_DEAL_VALIDATION`
- `COMM_DEAL_DOUBLE_TRIPLE_PLAY_NOM_VALIDATION`
- `COMM_DEAL_GAS_PHYS_VALIDATION`
- `COMM_DEAL_INS_PRICE_VALIDATION`
- `COMM_DEAL_NEXT_VALIDATION`
- `COMM_DEAL_OVERRIDE_BALANCE_VALIDATION`
- `COMM_DEAL_PROVISION_FEE_VALIDATION`
- `COMM_DEAL_SCHEDULED_DELIVERY_EVENTS_VALIDATION`
- `COMM_DEAL_SPLIT_VALIDATION`
- `COMM_DEAL_SQL_BLOB_VALIDATION`
- `COMM_DEAL_SQL_CFLOW_VALIDATION`
- `COMM_DEAL_TRAN_DB_VALIDATION`
- `COMM_DEAL_TSD_TSTD_INTEGRITY_VALIDATION`
- `COMM_DEAL_VALIDATE_COMM_SCHEDULE_HEADER_WITHOUT_DELIVERY_ID`
- `COMM_DEAL_VALIDATE_COMM_SCHEDULE_RECORD_WITH_DELETED_NOM`
- `COMM_DEAL_VALIDATE_DETECT_MISSING_TABLES`
- `COMM_DEAL_VALIDATE_DUAL_UOM_VALUE_VALIDATION`
- `COMM_DEAL_VALIDATE_KNOWN_UNKNOWN_RESETS`
- `COMM_DEAL_VALIDATE_MISSING_PROFILE_RECORDS`
- `COMM_DEAL_VALIDATE_MISSING_SCHEDULING_RECORDS`
- `COMM_DEAL_VALIDATE_TSD_RANGE`

## Constructors

None documented.

## Methods

### `values`

```java
public static COMM_DEAL_VALIDATION_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (COMM_DEAL_VALIDATION_ENUM c : COMM_DEAL_VALIDATION_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static COMM_DEAL_VALIDATION_ENUM valueOf(java.lang.String name)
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
public static COMM_DEAL_VALIDATION_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (COMM_DEAL_VALIDATION_ENUM c : COMM_DEAL_VALIDATION_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `COMM_DEAL_VALIDATION_ENUM.html`, `COMM_DEAL_VALIDATION_ENUM_1.html`
