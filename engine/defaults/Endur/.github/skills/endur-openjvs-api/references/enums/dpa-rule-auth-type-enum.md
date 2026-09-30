# DPA_RULE_AUTH_TYPE_ENUM

**Package:** `com.olf.openjvs.enums.paymentauth`  
**Kind:** enum  
**Declaration:** `public enum DPA_RULE_AUTH_TYPE_ENUM extends java.lang.Enum< DPA_RULE_AUTH_TYPE_ENUM >`

No class-level description documented.

## Constants

- `DPA_RULE_AUTH_TYPE_AUTO_AUTHORIZE`
- `DPA_RULE_AUTH_TYPE_AUTO_REJECT`
- `DPA_RULE_AUTH_TYPE_ERROR`
- `DPA_RULE_AUTH_TYPE_LAST_ENUM`
- `DPA_RULE_AUTH_TYPE_NONE`
- `DPA_RULE_AUTH_TYPE_NOT_APPLICABLE`
- `DPA_RULE_AUTH_TYPE_RUN_WORKFLOW`

## Constructors

None documented.

## Methods

### `values`

```java
public static DPA_RULE_AUTH_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DPA_RULE_AUTH_TYPE_ENUM c : DPA_RULE_AUTH_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DPA_RULE_AUTH_TYPE_ENUM valueOf(java.lang.String name)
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
public final int jvsValue()
```

No description documented.

### `fromInt`

```java
public static DPA_RULE_AUTH_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (DPA_RULE_AUTH_TYPE_ENUM c : DPA_RULE_AUTH_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DPA_RULE_AUTH_TYPE_ENUM.html`, `DPA_RULE_AUTH_TYPE_ENUM_1.html`
