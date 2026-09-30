# DAYTYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DAYTYPE extends java.lang.Enum< DAYTYPE >`

No class-level description documented.

## Constants

- `ACTUAL_DAY`
- `BUSINESS_DAY`

## Constructors

None documented.

## Methods

### `values`

```java
public static DAYTYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DAYTYPE c : DAYTYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DAYTYPE valueOf(java.lang.String name)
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
public static DAYTYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (DAYTYPE c : DAYTYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DAYTYPE.html`, `DAYTYPE_1.html`
