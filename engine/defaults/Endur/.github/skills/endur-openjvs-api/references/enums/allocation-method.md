# ALLOCATION_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ALLOCATION_METHOD extends java.lang.Enum< ALLOCATION_METHOD >`

No class-level description documented.

## Constants

- `ALLOCATION_METHOD_DAILY_SWING`
- `ALLOCATION_METHOD_MANUAL`
- `ALLOCATION_METHOD_NOT_ALLOCATABLE`
- `ALLOCATION_METHOD_OBA`
- `ALLOCATION_METHOD_OPER_PROVIDED_VAL`
- `ALLOCATION_METHOD_PRORATA`
- `ALLOCATION_METHOD_RANKING`

## Constructors

None documented.

## Methods

### `values`

```java
public static ALLOCATION_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ALLOCATION_METHOD c : ALLOCATION_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ALLOCATION_METHOD valueOf(java.lang.String name)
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
public static ALLOCATION_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (ALLOCATION_METHOD c : ALLOCATION_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ALLOCATION_METHOD.html`, `ALLOCATION_METHOD_1.html`
