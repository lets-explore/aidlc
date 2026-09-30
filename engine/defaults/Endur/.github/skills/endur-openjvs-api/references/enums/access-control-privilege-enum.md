# ACCESS_CONTROL_PRIVILEGE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ACCESS_CONTROL_PRIVILEGE_ENUM extends java.lang.Enum< ACCESS_CONTROL_PRIVILEGE_ENUM >`

No class-level description documented.

## Constants

- `ACCESS_CONTROL_PRIVILEGE_DELETE`
- `ACCESS_CONTROL_PRIVILEGE_EDIT`
- `ACCESS_CONTROL_PRIVILEGE_NONE`
- `ACCESS_CONTROL_PRIVILEGE_SAVE`
- `ACCESS_CONTROL_PRIVILEGE_SUSPEND`
- `ACCESS_CONTROL_PRIVILEGE_VIEW`

## Constructors

None documented.

## Methods

### `values`

```java
public static ACCESS_CONTROL_PRIVILEGE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ACCESS_CONTROL_PRIVILEGE_ENUM c : ACCESS_CONTROL_PRIVILEGE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ACCESS_CONTROL_PRIVILEGE_ENUM valueOf(java.lang.String name)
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
public static ACCESS_CONTROL_PRIVILEGE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (ACCESS_CONTROL_PRIVILEGE_ENUM c : ACCESS_CONTROL_PRIVILEGE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ACCESS_CONTROL_PRIVILEGE_ENUM.html`
