# SDR_LIFECYCLE_TRADE_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SDR_LIFECYCLE_TRADE_STATUS extends java.lang.Enum< SDR_LIFECYCLE_TRADE_STATUS >`

No class-level description documented.

## Constants

- `SDR_LIFECYCLE_TRADE_STATUS_BUSTED`
- `SDR_LIFECYCLE_TRADE_STATUS_CANCELLED`
- `SDR_LIFECYCLE_TRADE_STATUS_CTPY_ACCEPTED`
- `SDR_LIFECYCLE_TRADE_STATUS_CTPY_REQUESTED`
- `SDR_LIFECYCLE_TRADE_STATUS_CTPY_UNDO`
- `SDR_LIFECYCLE_TRADE_STATUS_DCO_GIVE_UP`
- `SDR_LIFECYCLE_TRADE_STATUS_DISPUTED`
- `SDR_LIFECYCLE_TRADE_STATUS_EARLY_TERMINATED`
- `SDR_LIFECYCLE_TRADE_STATUS_GENERATED`
- `SDR_LIFECYCLE_TRADE_STATUS_GENERATED_BUST`
- `SDR_LIFECYCLE_TRADE_STATUS_GENERATED_DISPUTE`
- `SDR_LIFECYCLE_TRADE_STATUS_LCE_PENDING`
- `SDR_LIFECYCLE_TRADE_STATUS_MODIFIED_TERMS`
- `SDR_LIFECYCLE_TRADE_STATUS_NONE`
- `SDR_LIFECYCLE_TRADE_STATUS_NOVATED`
- `SDR_LIFECYCLE_TRADE_STATUS_NOVATION_FEE_PROCESSED`
- `SDR_LIFECYCLE_TRADE_STATUS_OPTION_DELIVERED`
- `SDR_LIFECYCLE_TRADE_STATUS_OPTION_EXERCISED`
- `SDR_LIFECYCLE_TRADE_STATUS_PARTIAL_NOVATED`
- `SDR_LIFECYCLE_TRADE_STATUS_PARTIAL_TERMINATED`
- `SDR_LIFECYCLE_TRADE_STATUS_SENT_ACCEPTANCE_WAITING_FOR_STATUS`
- `SDR_LIFECYCLE_TRADE_STATUS_SENT_UNDO_WAITING_FOR_STATUS`
- `SDR_LIFECYCLE_TRADE_STATUS_SENT_WAITING_FOR_STATUS`
- `SDR_LIFECYCLE_TRADE_STATUS_UNKOWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static SDR_LIFECYCLE_TRADE_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SDR_LIFECYCLE_TRADE_STATUS c : SDR_LIFECYCLE_TRADE_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SDR_LIFECYCLE_TRADE_STATUS valueOf(java.lang.String name)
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
public static SDR_LIFECYCLE_TRADE_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (SDR_LIFECYCLE_TRADE_STATUS c : SDR_LIFECYCLE_TRADE_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SDR_LIFECYCLE_TRADE_STATUS.html`, `SDR_LIFECYCLE_TRADE_STATUS_1.html`
