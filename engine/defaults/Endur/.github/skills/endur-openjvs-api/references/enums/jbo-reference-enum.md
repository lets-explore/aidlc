# JBO_REFERENCE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum JBO_REFERENCE_ENUM extends java.lang.Enum< JBO_REFERENCE_ENUM >`

No class-level description documented.

## Constants

- `CPLIB_OPENJVS_REFERENCE`
- `CPLIB_SCRIPT_REFERENCE`
- `JBO_SCRIPT_REFERENCE`
- `JVS_SCRIPT_REFERENCE`
- `NET_STUB_REFERENCE`
- `NON_JBO_SCRIPT`
- `NVS_SCRIPT_REFERENCE`

## Constructors

None documented.

## Methods

### `values`

```java
public static JBO_REFERENCE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (JBO_REFERENCE_ENUM c : JBO_REFERENCE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static JBO_REFERENCE_ENUM valueOf(java.lang.String name)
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
public static JBO_REFERENCE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (JBO_REFERENCE_ENUM c : JBO_REFERENCE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `JBO_REFERENCE_ENUM.html`, `JBO_REFERENCE_ENUM_1.html`
