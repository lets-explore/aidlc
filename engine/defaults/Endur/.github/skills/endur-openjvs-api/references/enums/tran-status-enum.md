# TRAN_STATUS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRAN_STATUS_ENUM extends java.lang.Enum< TRAN_STATUS_ENUM >`

No class-level description documented.

## Constants

- `NUM_TRAN_STATUSES`
- `TRAN_STATUS_AMENDED`
- `TRAN_STATUS_AMENDED_CLOSED`
- `TRAN_STATUS_AMENDED_NEW`
- `TRAN_STATUS_ASSIGNMENT_NEW`
- `TRAN_STATUS_BUYOUT`
- `TRAN_STATUS_BUYOUT_NEW`
- `TRAN_STATUS_BUYOUT_SPLIT_NEW`
- `TRAN_STATUS_CANCELLED`
- `TRAN_STATUS_CANCELLED_NEW`
- `TRAN_STATUS_CLOSEOUT`
- `TRAN_STATUS_DELETED`
- `TRAN_STATUS_EXERCISE_CANCEL_NEW`
- `TRAN_STATUS_EXTEND_NEW`
- `TRAN_STATUS_GIVEUP_CLOSED`
- `TRAN_STATUS_MATURED`
- `TRAN_STATUS_NEW`
- `TRAN_STATUS_NOVATION_NEW`
- `TRAN_STATUS_PENDING`
- `TRAN_STATUS_PROPOSED`
- `TRAN_STATUS_RECOUPON_NEW`
- `TRAN_STATUS_REDENOMINATED_NEW`
- `TRAN_STATUS_ROLLOVER_NEW`
- `TRAN_STATUS_SPLIT_CLOSED`
- `TRAN_STATUS_TEMPLATE`
- `TRAN_STATUS_VALIDATED`
- `TRAN_STATUS_VIEW_BUYOUT`
- `TRAN_STATUS_VIEW_NOVATION`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRAN_STATUS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRAN_STATUS_ENUM c : TRAN_STATUS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRAN_STATUS_ENUM valueOf(java.lang.String name)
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
public static TRAN_STATUS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRAN_STATUS_ENUM c : TRAN_STATUS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRAN_STATUS_ENUM.html`, `TRAN_STATUS_ENUM_1.html`
