# ACCESS_CONTROL_REPORT_ID_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ACCESS_CONTROL_REPORT_ID_ENUM extends java.lang.Enum< ACCESS_CONTROL_REPORT_ID_ENUM >`

No class-level description documented.

## Constants

- `ACCESS_CONTROL_REPORT_ID_NONE`
- `INDEX_REPORT_AC_PROFILE`
- `INDEX_REPORT_SECGROUP_BY_CTRLGROUP`
- `INDEX_REPORT_SECGROUP_BY_INDEX`
- `INDEX_REPORT_USERS_BY_CTLGROUP`
- `INDEX_REPORT_USERS_BY_INDEX`

## Constructors

None documented.

## Methods

### `values`

```java
public static ACCESS_CONTROL_REPORT_ID_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ACCESS_CONTROL_REPORT_ID_ENUM c : ACCESS_CONTROL_REPORT_ID_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ACCESS_CONTROL_REPORT_ID_ENUM valueOf(java.lang.String name)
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
public static ACCESS_CONTROL_REPORT_ID_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (ACCESS_CONTROL_REPORT_ID_ENUM c : ACCESS_CONTROL_REPORT_ID_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ACCESS_CONTROL_REPORT_ID_ENUM.html`
