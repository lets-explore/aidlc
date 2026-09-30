# COLLATERAL_ACTION_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum COLLATERAL_ACTION_STATUS extends java.lang.Enum< COLLATERAL_ACTION_STATUS >`

No class-level description documented.

## Constants

- `COLL_ACTION_STATUS_AMENDED`
- `COLL_ACTION_STATUS_AMENDED_NEW`
- `COLL_ACTION_STATUS_CANCELLED`
- `COLL_ACTION_STATUS_CANCELLED_NEW`
- `COLL_ACTION_STATUS_DELETED`
- `COLL_ACTION_STATUS_MATURED`
- `COLL_ACTION_STATUS_NEW`
- `COLL_ACTION_STATUS_NONE`
- `COLL_ACTION_STATUS_PENDING`
- `COLL_ACTION_STATUS_PROPOSED`
- `COLL_ACTION_STATUS_REPO_ACTION`
- `COLL_ACTION_STATUS_TEMPLATE`
- `COLL_ACTION_STATUS_VALIDATED`

## Constructors

None documented.

## Methods

### `values`

```java
public static COLLATERAL_ACTION_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (COLLATERAL_ACTION_STATUS c : COLLATERAL_ACTION_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static COLLATERAL_ACTION_STATUS valueOf(java.lang.String name)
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
public static COLLATERAL_ACTION_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (COLLATERAL_ACTION_STATUS c : COLLATERAL_ACTION_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `COLLATERAL_ACTION_STATUS.html`, `COLLATERAL_ACTION_STATUS_1.html`
