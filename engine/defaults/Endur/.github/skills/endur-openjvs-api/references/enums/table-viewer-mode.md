# TABLE_VIEWER_MODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TABLE_VIEWER_MODE extends java.lang.Enum< TABLE_VIEWER_MODE >`

No class-level description documented.

## Constants

- `TABLE_VIEWER_DEFAULT`
- `TABLE_VIEWER_DOT_NET`
- `TABLE_VIEWER_LEGACY`

## Constructors

None documented.

## Methods

### `values`

```java
public static TABLE_VIEWER_MODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TABLE_VIEWER_MODE c : TABLE_VIEWER_MODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TABLE_VIEWER_MODE valueOf(java.lang.String name)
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
public static TABLE_VIEWER_MODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (TABLE_VIEWER_MODE c : TABLE_VIEWER_MODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TABLE_VIEWER_MODE.html`, `TABLE_VIEWER_MODE_1.html`
