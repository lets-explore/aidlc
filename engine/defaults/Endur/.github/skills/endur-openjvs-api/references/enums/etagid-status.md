# ETAGID_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ETAGID_STATUS extends java.lang.Enum< ETAGID_STATUS >`

No class-level description documented.

## Constants

- `ETAGID_STATUS_CHANGED`
- `ETAGID_STATUS_CONFIRMED`
- `ETAGID_STATUS_DONE`
- `ETAGID_STATUS_PENDING`
- `ETAGID_STATUS_UNKNOWN`
- `ETAGID_STATUS_UNLINK`
- `ETAGID_STATUS_UNSUBMITTED`

## Constructors

None documented.

## Methods

### `values`

```java
public static ETAGID_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ETAGID_STATUS c : ETAGID_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ETAGID_STATUS valueOf(java.lang.String name)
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
public static ETAGID_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (ETAGID_STATUS c : ETAGID_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ETAGID_STATUS.html`, `ETAGID_STATUS_1.html`
