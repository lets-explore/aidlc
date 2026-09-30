# AVS_TASK_COLUMN_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum AVS_TASK_COLUMN_ENUM extends java.lang.Enum< AVS_TASK_COLUMN_ENUM >`

No class-level description documented.

## Constants

- `AVS_TASK_DESCRIPTION_COLUMN`
- `AVS_TASK_ID_COLUMN`
- `AVS_TASK_NAME_COLUMN`
- `AVS_TASK_REPEAT_INTERVAL_COLUMN`
- `AVS_TASK_START_TIME_COLUMN`
- `AVS_TASK_UNTIL_TIME_COLUMN`

## Constructors

None documented.

## Methods

### `values`

```java
public static AVS_TASK_COLUMN_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (AVS_TASK_COLUMN_ENUM c : AVS_TASK_COLUMN_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static AVS_TASK_COLUMN_ENUM valueOf(java.lang.String name)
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
public static AVS_TASK_COLUMN_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (AVS_TASK_COLUMN_ENUM c : AVS_TASK_COLUMN_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `AVS_TASK_COLUMN_ENUM.html`, `AVS_TASK_COLUMN_ENUM_1.html`
