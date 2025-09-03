USE usof_db

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    login VARCHAR(50) NOT NULL UNIQUE,       -- unique login name
    password_hash CHAR(60) NOT NULL,         -- hashed passwords (bcrypt)
    full_name VARCHAR(100) NOT NULL,         -- real user name
    email VARCHAR(255) NOT NULL UNIQUE,
    email_verified BOOLEAN DEFAULT FALSE,    -- whether email is verified
    profile_picture VARCHAR(255),            -- URL or file path to profile picture
    rating INT DEFAULT 0,                    -- automatically calculated rating
    user_role ENUM('user', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE posts (
    post_id INT AUTO_INCREMENT PRIMARY KEY,
    author_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    post_status ENUM('active', 'inactive') DEFAULT 'active',
    content TEXT  NOT NULL,
    image_url VARCHAR(255), 
    publish_date DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (author_id) REFERENCES users(user_id)
     ON DELETE CASCADE
);

CREATE TABLE categories (
    category_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(50) NOT NULL UNIQUE,
    category_description TEXT NOT NULL
);

CREATE TABLE post_categories (
    post_id INT NOT NULL,
    category_id INT NOT NULL,
    PRIMARY KEY (post_id, category_id),
    FOREIGN KEY (post_id) REFERENCES post(post_id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE
)

CREATE TABLE comments (
    comment_id INT AUTO_INCREMENT PRIMARY KEY,
    author_id INT NOT NULL,
    publish_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    content TEXT NOT NULL
)

CREATE TABLE likes (
    like_id INT AUTO_INCREMENT PRIMARY KEY,
    publish_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    target_type ENUM('post', 'comment') NOT NULL,
    target_id INT NOT NULL,
    like_type ENUM(like, dislike),

    FOREIGN KEY (author_id) REFERENCES users(user_id)
)